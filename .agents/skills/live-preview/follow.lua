-- Sourced by `nvim -R -S follow.lua FILE`: shows FILE as a live, read-only
-- draft. The pane never has focus, so autoread alone would never fire; a
-- watcher on the file's directory reloads it on every write, including
-- writes that replace the file by renaming over it.
local buf = vim.api.nvim_get_current_buf()
local path = vim.api.nvim_buf_get_name(buf)
local name = vim.fs.basename(path)

vim.bo[buf].autoread = true
vim.bo[buf].modifiable = false
vim.wo.spell = false

-- open-preview.sh keeps language servers off; linters could still flag a
-- draft that has no project around it. Treesitter still highlights it.
local function quiet()
  vim.diagnostic.enable(false, { bufnr = buf })
end
vim.api.nvim_create_autocmd("FileChangedShellPost", { buffer = buf, callback = quiet })
quiet()

local watcher = assert(vim.uv.new_fs_event())
watcher:start(vim.fs.dirname(path), {}, function(err, file)
  if err or file ~= name then
    return
  end
  vim.schedule(function()
    if vim.api.nvim_buf_is_valid(buf) then
      vim.cmd.checktime(buf)
    end
  end)
end)
vim.api.nvim_create_autocmd("VimLeavePre", {
  callback = function()
    watcher:stop()
  end,
})
