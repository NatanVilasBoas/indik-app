// Permite requisições HTTP (sem TLS) no iOS apenas em builds Debug.
// O Info.plist versionado mantém NSAllowsArbitraryLoads=false; esta fase de
// build altera somente o Info.plist gerado do app quando CONFIGURATION=Debug,
// então builds Release continuam com o ATS padrão.
const { withXcodeProject } = require("expo/config-plugins");

const PHASE_NAME = "[Dev] Allow HTTP in Debug (ATS)";

const SHELL_SCRIPT = [
  'if [ "$CONFIGURATION" = "Debug" ]; then',
  '  PLIST="$TARGET_BUILD_DIR/$INFOPLIST_PATH"',
  '  /usr/libexec/PlistBuddy -c "Set :NSAppTransportSecurity:NSAllowsArbitraryLoads true" "$PLIST" 2>/dev/null || /usr/libexec/PlistBuddy -c "Add :NSAppTransportSecurity:NSAllowsArbitraryLoads bool true" "$PLIST"',
  '  echo "ATS: NSAllowsArbitraryLoads habilitado (Debug)"',
  "fi",
  "",
].join("\\n");

const addDevHttpPhase = (project) => {
  const phases = project.hash.project.objects.PBXShellScriptBuildPhase ?? {};
  const alreadyAdded = Object.values(phases).some(
    (phase) =>
      typeof phase === "object" &&
      (phase.name === PHASE_NAME || phase.name === `"${PHASE_NAME}"`),
  );

  if (alreadyAdded) return project;

  project.addBuildPhase(
    [],
    "PBXShellScriptBuildPhase",
    PHASE_NAME,
    project.getFirstTarget().uuid,
    {
      shellPath: "/bin/sh",
      shellScript: SHELL_SCRIPT,
      // Garante que a fase rode depois do Info.plist ser gerado.
      inputPaths: ['"$(TARGET_BUILD_DIR)/$(INFOPLIST_PATH)"'],
    },
  );

  return project;
};

const withDevHttp = (config) =>
  withXcodeProject(config, (cfg) => {
    addDevHttpPhase(cfg.modResults);
    return cfg;
  });

module.exports = withDevHttp;
module.exports.addDevHttpPhase = addDevHttpPhase;
