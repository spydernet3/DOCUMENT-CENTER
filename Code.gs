function doGet() {
  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('DOCUMENT CENTER')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function getAppData() {
  const props = PropertiesService.getScriptProperties(); // changed
  const data = props.getProperty('DOC_DB');
  return data ? JSON.parse(data) : { categories: {}, tracker: [] };
}

function saveData(data) {
  const props = PropertiesService.getScriptProperties(); // changed
  props.setProperty('DOC_DB', JSON.stringify(data));
  return "OK";
}
