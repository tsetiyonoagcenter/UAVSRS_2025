var wms_layers = [];


        var lyr_googlesat_0 = new ol.layer.Tile({
            'title': 'google sat',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=s&hl=en&x={x}&y={y}&z={z}'
            })
        });
var format_250806west_1 = new ol.format.GeoJSON();
var features_250806west_1 = format_250806west_1.readFeatures(json_250806west_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_250806west_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_250806west_1.addFeatures(features_250806west_1);
var lyr_250806west_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_250806west_1, 
                style: style_250806west_1,
                popuplayertitle: '250806west',
                interactive: true,
                title: '<img src="styles/legend/250806west_1.png" /> 250806west'
            });
var format_250806east_2 = new ol.format.GeoJSON();
var features_250806east_2 = format_250806east_2.readFeatures(json_250806east_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_250806east_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_250806east_2.addFeatures(features_250806east_2);
var lyr_250806east_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_250806east_2, 
                style: style_250806east_2,
                popuplayertitle: '250806east',
                interactive: true,
                title: '<img src="styles/legend/250806east_2.png" /> 250806east'
            });
var format_250714west_3 = new ol.format.GeoJSON();
var features_250714west_3 = format_250714west_3.readFeatures(json_250714west_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_250714west_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_250714west_3.addFeatures(features_250714west_3);
var lyr_250714west_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_250714west_3, 
                style: style_250714west_3,
                popuplayertitle: '250714west',
                interactive: true,
                title: '<img src="styles/legend/250714west_3.png" /> 250714west'
            });
var format_250714east_4 = new ol.format.GeoJSON();
var features_250714east_4 = format_250714east_4.readFeatures(json_250714east_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_250714east_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_250714east_4.addFeatures(features_250714east_4);
var lyr_250714east_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_250714east_4, 
                style: style_250714east_4,
                popuplayertitle: '250714east',
                interactive: true,
                title: '<img src="styles/legend/250714east_4.png" /> 250714east'
            });
var format_250630west_5 = new ol.format.GeoJSON();
var features_250630west_5 = format_250630west_5.readFeatures(json_250630west_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_250630west_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_250630west_5.addFeatures(features_250630west_5);
var lyr_250630west_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_250630west_5, 
                style: style_250630west_5,
                popuplayertitle: '250630west',
                interactive: true,
                title: '<img src="styles/legend/250630west_5.png" /> 250630west'
            });
var format_250630east_6 = new ol.format.GeoJSON();
var features_250630east_6 = format_250630east_6.readFeatures(json_250630east_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_250630east_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_250630east_6.addFeatures(features_250630east_6);
var lyr_250630east_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_250630east_6, 
                style: style_250630east_6,
                popuplayertitle: '250630east',
                interactive: true,
                title: '<img src="styles/legend/250630east_6.png" /> 250630east'
            });
var format_250513west_7 = new ol.format.GeoJSON();
var features_250513west_7 = format_250513west_7.readFeatures(json_250513west_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_250513west_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_250513west_7.addFeatures(features_250513west_7);
var lyr_250513west_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_250513west_7, 
                style: style_250513west_7,
                popuplayertitle: '250513west',
                interactive: true,
                title: '<img src="styles/legend/250513west_7.png" /> 250513west'
            });
var format_250513east_8 = new ol.format.GeoJSON();
var features_250513east_8 = format_250513east_8.readFeatures(json_250513east_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_250513east_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_250513east_8.addFeatures(features_250513east_8);
var lyr_250513east_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_250513east_8, 
                style: style_250513east_8,
                popuplayertitle: '250513east',
                interactive: true,
                title: '<img src="styles/legend/250513east_8.png" /> 250513east'
            });
var group_250513 = new ol.layer.Group({
                                layers: [lyr_250513west_7,lyr_250513east_8,],
                                fold: "open",
                                title: '250513'});
var group_250630 = new ol.layer.Group({
                                layers: [lyr_250630west_5,lyr_250630east_6,],
                                fold: "open",
                                title: '250630'});
var group_250714 = new ol.layer.Group({
                                layers: [lyr_250714west_3,lyr_250714east_4,],
                                fold: "open",
                                title: '250714'});
var group_250806 = new ol.layer.Group({
                                layers: [lyr_250806west_1,lyr_250806east_2,],
                                fold: "open",
                                title: '250806'});

lyr_googlesat_0.setVisible(true);lyr_250806west_1.setVisible(true);lyr_250806east_2.setVisible(true);lyr_250714west_3.setVisible(true);lyr_250714east_4.setVisible(true);lyr_250630west_5.setVisible(true);lyr_250630east_6.setVisible(true);lyr_250513west_7.setVisible(true);lyr_250513east_8.setVisible(true);
var layersList = [lyr_googlesat_0,group_250806,group_250714,group_250630,group_250513];
lyr_250806west_1.set('fieldAliases', {'id': 'id', 'area': 'area', 'Link': 'Link', });
lyr_250806east_2.set('fieldAliases', {'id': 'id', 'area': 'area', 'Link': 'Link', });
lyr_250714west_3.set('fieldAliases', {'id': 'id', 'area': 'area', 'Link': 'Link', });
lyr_250714east_4.set('fieldAliases', {'id': 'id', 'area': 'area', 'Link': 'Link', });
lyr_250630west_5.set('fieldAliases', {'id': 'id', 'area': 'area', 'Link': 'Link', });
lyr_250630east_6.set('fieldAliases', {'id': 'id', 'area': 'area', 'Link': 'Link', });
lyr_250513west_7.set('fieldAliases', {'id': 'id', 'area': 'area', 'Link': 'Link', });
lyr_250513east_8.set('fieldAliases', {'id': 'id', 'area': 'area', 'Link': 'Link', });
lyr_250806west_1.set('fieldImages', {'id': '', 'area': '', 'Link': '', });
lyr_250806east_2.set('fieldImages', {'id': '', 'area': '', 'Link': '', });
lyr_250714west_3.set('fieldImages', {'id': '', 'area': '', 'Link': '', });
lyr_250714east_4.set('fieldImages', {'id': '', 'area': '', 'Link': '', });
lyr_250630west_5.set('fieldImages', {'id': '', 'area': '', 'Link': '', });
lyr_250630east_6.set('fieldImages', {'id': '', 'area': '', 'Link': '', });
lyr_250513west_7.set('fieldImages', {'id': '', 'area': '', 'Link': '', });
lyr_250513east_8.set('fieldImages', {'id': '', 'area': '', 'Link': '', });
lyr_250806west_1.set('fieldLabels', {'id': 'no label', 'area': 'no label', 'Link': 'no label', });
lyr_250806east_2.set('fieldLabels', {'id': 'no label', 'area': 'no label', 'Link': 'no label', });
lyr_250714west_3.set('fieldLabels', {'id': 'no label', 'area': 'no label', 'Link': 'no label', });
lyr_250714east_4.set('fieldLabels', {'id': 'no label', 'area': 'no label', 'Link': 'no label', });
lyr_250630west_5.set('fieldLabels', {'id': 'no label', 'area': 'no label', 'Link': 'no label', });
lyr_250630east_6.set('fieldLabels', {'id': 'no label', 'area': 'no label', 'Link': 'no label', });
lyr_250513west_7.set('fieldLabels', {'id': 'no label', 'area': 'no label', 'Link': 'no label', });
lyr_250513east_8.set('fieldLabels', {'id': 'no label', 'area': 'no label', 'Link': 'no label', });
lyr_250513east_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});