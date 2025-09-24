ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32644").setExtent([439918.789428, 1823458.683845, 440131.944771, 1823571.102549]);
var wms_layers = [];

var lyr_Taskof20250922T141048062Zorthophoto_0 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Task-of-2025-09-22T141048062Z-orthophoto<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Taskof20250922T141048062Zorthophoto_0.png",
            attributions: ' ',
            projection: 'EPSG:32644',
            alwaysInRange: true,
            imageExtent: [439931.933914, 1823269.127452, 440071.229981, 1823764.817410]
        })
    });
var format_area_1 = new ol.format.GeoJSON();
var features_area_1 = format_area_1.readFeatures(json_area_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32644'});
var jsonSource_area_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_area_1.addFeatures(features_area_1);
var lyr_area_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_area_1, 
                style: style_area_1,
                popuplayertitle: 'area',
                interactive: true,
                title: '<img src="styles/legend/area_1.png" /> area'
            });

lyr_Taskof20250922T141048062Zorthophoto_0.setVisible(true);lyr_area_1.setVisible(true);
var layersList = [lyr_Taskof20250922T141048062Zorthophoto_0,lyr_area_1];
lyr_area_1.set('fieldAliases', {'id': 'id', 'name': 'name', 'area': 'area', });
lyr_area_1.set('fieldImages', {'id': '', 'name': '', 'area': '', });
lyr_area_1.set('fieldLabels', {'id': 'no label', 'name': 'no label', 'area': 'no label', });
lyr_area_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});