sap.ui.define([
  "sap/ui/core/UIComponent",
  "sap/ui/model/json/JSONModel"
], function(UIComponent, JSONModel) {
  return UIComponent.extend("ui5.quickstart.Component", {
    metadata: { manifest: "json" },
    init: function() {
      UIComponent.prototype.init.apply(this, arguments);
      var oModel = new JSONModel();
      oModel.loadData("model/products.json");
      this.setModel(oModel);
    }
  });
});
