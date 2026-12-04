"""Launch the selected Orus service from its worktree in a Rex terminal."""

import fcntl
import os
from pathlib import Path
import socket
import subprocess
import sys


def orus_root(cwd):
    git = subprocess.run(
        ["git", "-C", cwd, "rev-parse", "--path-format=absolute", "--git-common-dir", "--show-toplevel"],
        capture_output=True, text=True,
    )
    if git.returncode == 0:
        common, root = git.stdout.splitlines()
        if Path(common).resolve() == (Path.home() / "projects/orus-monorepo/.git").resolve():
            return Path(root)
    return None


def listening_backend():
    # Also recognize the official stack started outside the menu.
    pids = subprocess.run(
        ["/usr/sbin/lsof", "-nP", "-tiTCP:3000", "-sTCP:LISTEN"], capture_output=True, text=True,
    ).stdout.splitlines()
    for pid in set(pids):
        files = subprocess.check_output(["/usr/sbin/lsof", "-a", "-p", pid, "-d", "cwd", "-Fn"], text=True)
        for line in files.splitlines():
            if line.startswith("n"):
                cwd = Path(line[1:])
                root = orus_root(cwd)
                if root and cwd == root / "packages/apps/backend":
                    return root
        sys.exit("Port 3000 occupé par un processus autre que le backend Orus.")


def available_port(preferred):
    with socket.socket() as sock:
        try:
            sock.bind(("127.0.0.1", preferred))
        except OSError:
            sock.bind(("127.0.0.1", 0))
        return sock.getsockname()[1]


def launch(package, *args):
    os.execvp("pnpm", ["pnpm", "--filter", "@orus.eu/" + package, "exec", *args])


def storybook():
    package = Path.cwd() / "packages/libs/pharaoh-next"
    executable = package / "node_modules/.bin/storybook"
    if not os.access(executable, os.X_OK):
        sys.exit("Storybook est introuvable. Lance pnpm install dans ce worktree.")

    port = available_port(6007)
    print(f"Storybook Pharaoh Next : http://localhost:{port}", flush=True)
    os.chdir(package)
    # The shim execs Node directly; pnpm exec puts it in a separate process group.
    os.execv(executable, [str(executable), "dev", "--host", "127.0.0.1", "--port", str(port), "--exact-port", "--ci"])


def app():
    cache = Path.home() / "Library/Caches/rex"
    cache.mkdir(parents=True, exist_ok=True)
    # Hold the lock through startup too, before the API has bound port 3000.
    with (cache / "orus-backend.lock").open("a+") as lock:
        try:
            fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError:
            lock.seek(0)
            owner = lock.read() or "démarrage en cours"
        else:
            owner = listening_backend()
            if not owner:
                lock.seek(0)
                lock.truncate()
                lock.write(str(Path.cwd()))
                lock.flush()
                print("Application : http://localhost:3001", flush=True)
                subprocess.run(["./tools/dev.containers.minimal.start.sh"], check=True)
                return subprocess.call(["./tools/dev.app.sh"])

    port = available_port(3101)
    print(f"Frontend : http://localhost:{port}\nBackend partagé : {owner}", flush=True)
    # Vite derives both proxy destinations from this variable, not its CLI port.
    os.environ["ORUS_FRONTEND_PORT"] = "3001"
    launch("frontend", "vite", "--host", "127.0.0.1", "--port", str(port), "--strictPort")


if __name__ == "__main__":
    action = sys.argv[1]
    if action == "root":
        root = orus_root(sys.argv[2])
        if not root:
            sys.exit(1)
        print(root)
    elif action == "app":
        os.environ["DISABLE_OPEN"] = "true"
        try:
            sys.exit(app())
        except KeyboardInterrupt:
            sys.exit(130)
    elif action == "storybook":
        storybook()
