exports = {
  addReadOnlyToConfig: addReadOnlyToConfig,
};

function addReadOnlyToConfig(config, readOnlyValue, executedKeys = []) {
  if (Array.isArray(config)) {
    config.forEach((item) => {
      if (
        Object.prototype.hasOwnProperty.call(item, "name") &&
        Object.prototype.hasOwnProperty.call(item, "displayName") &&
        Object.prototype.hasOwnProperty.call(item, "default")
      ) {
        if (executedKeys && executedKeys.indexOf(item.name) !== -1) {
          item.readOnly = !readOnlyValue;
        } else {
          item.readOnly = readOnlyValue;
        }
      }

      if (item.config && Array.isArray(item.config)) {
        item.config = addReadOnlyToConfig(item.config, readOnlyValue);
      }
    });
  }

  return config;
}
