async function getPort(): Promise<number | null> {
  const { FileUtils } = ChromeUtils.importESModule(
    "resource://gre/modules/FileUtils.sys.mjs",
  );
  const home = FileUtils.getDir("Home", []).path;
  const targetPath = PathUtils.join(
    home,
    ".deepseek-for-zotero",
    "config.json",
  );
  if (!(await IOUtils.exists(targetPath))) {
    new ztoolkit.ProgressWindow(addon.data.config.addonName)
      .createLine({
        text: "Config file not found",
        type: "error",
      })
      .show(2000);
    return null;
  }
  const config = await IOUtils.readJSON(targetPath);
  console.log(config);
  if (!config.port) {
    new ztoolkit.ProgressWindow(addon.data.config.addonName)
      .createLine({
        text: "Port not found in config",
        type: "error",
      })
      .show(2000);
    return null;
  }
  return config.port;
}

export { getPort };
