local home = os.getenv("HOME")
local helper = home .. "/.config/rex/orus-server.py"
local items = {
  { id = "app", title = "Application locale" },
  { id = "storybook", title = "Storybook Pharaoh Next" },
}

local function focus_running(ctx, label)
  for _, session in ipairs(assert(rex.call("session.list")).sessions) do
    local id = session.session_id
    local blocks = assert(rex.call("session.list_blocks", { session_id = id })).blocks
    for _, block in ipairs(blocks) do
      if block.label == label and block.window_id then
        local process = rex.block.call("com.superlogical.terminal", "process", { block_id = block.block_id })
        if process and process.child and not process.last_exit then
          assert(rex.call("session.focus_block", { session_id = id, block_id = block.block_id }))
          if id ~= ctx.session_id or block.window_id ~= ctx.window_id then
            rex.client.queue("session.select", { session_id = id, window_id = block.window_id })
          end
          return true
        end
      end
    end
  end
end

rex.action({
  name = "orus_project",
  title = "Commandes du projet Orus",
  run = function(ctx)
    local process = rex.block.call("com.superlogical.terminal", "process", { block_id = ctx.block_id })
    local cwd = process and process.foreground and process.foreground.cwd
    local result = cwd and assert(rex.exec({ "/usr/bin/python3", helper, "root", cwd }))
    if not result or not result.ok then error("Ce menu nécessite un worktree Orus.", 0) end
    local root = result.stdout:gsub("\n$", "")

    local choice = rex.ui.pick({ title = "Orus", placeholder = "Filtrer les commandes", items = items })
    if not choice then return end
    local label = (choice == "app" and "App" or "Storybook") .. " · " .. root:gsub("^" .. home:gsub("(%W)", "%%%1") .. "/", "~/")
    if focus_running(ctx, label) then return end

    return assert(rex.call("session.new_split", {
      session_id = ctx.session_id,
      anchor_id = ctx.block_id,
      direction = "vertical",
      side = "after",
      ratio = 0.75,
      focus = false,
      layout = rex.layout.block({
        flavor = "com.superlogical.terminal.shell",
        label = label,
        options = { cwd = root, command = { "mise", "exec", "--", "/usr/bin/python3", helper, choice } },
      }),
    }))
  end,
})
