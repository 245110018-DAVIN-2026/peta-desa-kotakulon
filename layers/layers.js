var wms_layers = [];

var format_hutankotakulon_0 = new ol.format.GeoJSON();
var features_hutankotakulon_0 = format_hutankotakulon_0.readFeatures(json_hutankotakulon_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_hutankotakulon_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_hutankotakulon_0.addFeatures(features_hutankotakulon_0);
var lyr_hutankotakulon_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_hutankotakulon_0, 
                style: style_hutankotakulon_0,
                popuplayertitle: 'hutan kotakulon',
                interactive: true,
                title: '<img src="styles/legend/hutankotakulon_0.png" /> hutan kotakulon'
            });
var format_DesaIndonesia_1 = new ol.format.GeoJSON();
var features_DesaIndonesia_1 = format_DesaIndonesia_1.readFeatures(json_DesaIndonesia_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaIndonesia_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaIndonesia_1.addFeatures(features_DesaIndonesia_1);
var lyr_DesaIndonesia_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaIndonesia_1, 
                style: style_DesaIndonesia_1,
                popuplayertitle: 'Desa Indonesia',
                interactive: true,
                title: '<img src="styles/legend/DesaIndonesia_1.png" /> Desa Indonesia'
            });
var format_jalandesakotakulon_2 = new ol.format.GeoJSON();
var features_jalandesakotakulon_2 = format_jalandesakotakulon_2.readFeatures(json_jalandesakotakulon_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalandesakotakulon_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalandesakotakulon_2.addFeatures(features_jalandesakotakulon_2);
var lyr_jalandesakotakulon_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalandesakotakulon_2, 
                style: style_jalandesakotakulon_2,
                popuplayertitle: 'jalan desa kotakulon',
                interactive: true,
                title: '<img src="styles/legend/jalandesakotakulon_2.png" /> jalan desa kotakulon'
            });
var format_ggdesakotakulon_3 = new ol.format.GeoJSON();
var features_ggdesakotakulon_3 = format_ggdesakotakulon_3.readFeatures(json_ggdesakotakulon_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ggdesakotakulon_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ggdesakotakulon_3.addFeatures(features_ggdesakotakulon_3);
var lyr_ggdesakotakulon_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ggdesakotakulon_3, 
                style: style_ggdesakotakulon_3,
                popuplayertitle: 'gg desa kotakulon',
                interactive: true,
                title: '<img src="styles/legend/ggdesakotakulon_3.png" /> gg desa kotakulon'
            });
var format_bangunandesakotakulon_4 = new ol.format.GeoJSON();
var features_bangunandesakotakulon_4 = format_bangunandesakotakulon_4.readFeatures(json_bangunandesakotakulon_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bangunandesakotakulon_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bangunandesakotakulon_4.addFeatures(features_bangunandesakotakulon_4);
var lyr_bangunandesakotakulon_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bangunandesakotakulon_4, 
                style: style_bangunandesakotakulon_4,
                popuplayertitle: 'bangunan desa kotakulon',
                interactive: true,
                title: '<img src="styles/legend/bangunandesakotakulon_4.png" /> bangunan desa kotakulon'
            });
var format_kantordesakotakulon_5 = new ol.format.GeoJSON();
var features_kantordesakotakulon_5 = format_kantordesakotakulon_5.readFeatures(json_kantordesakotakulon_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kantordesakotakulon_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kantordesakotakulon_5.addFeatures(features_kantordesakotakulon_5);
var lyr_kantordesakotakulon_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kantordesakotakulon_5, 
                style: style_kantordesakotakulon_5,
                popuplayertitle: 'kantor desa kotakulon',
                interactive: true,
                title: '<img src="styles/legend/kantordesakotakulon_5.png" /> kantor desa kotakulon'
            });
var format_tempatibadah_6 = new ol.format.GeoJSON();
var features_tempatibadah_6 = format_tempatibadah_6.readFeatures(json_tempatibadah_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_tempatibadah_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_tempatibadah_6.addFeatures(features_tempatibadah_6);
var lyr_tempatibadah_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_tempatibadah_6, 
                style: style_tempatibadah_6,
                popuplayertitle: 'tempat ibadah',
                interactive: true,
                title: '<img src="styles/legend/tempatibadah_6.png" /> tempat ibadah'
            });
var format_sungaikotakulon_7 = new ol.format.GeoJSON();
var features_sungaikotakulon_7 = format_sungaikotakulon_7.readFeatures(json_sungaikotakulon_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sungaikotakulon_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sungaikotakulon_7.addFeatures(features_sungaikotakulon_7);
var lyr_sungaikotakulon_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sungaikotakulon_7, 
                style: style_sungaikotakulon_7,
                popuplayertitle: 'sungai kotakulon',
                interactive: true,
                title: '<img src="styles/legend/sungaikotakulon_7.png" /> sungai kotakulon'
            });

lyr_hutankotakulon_0.setVisible(true);lyr_DesaIndonesia_1.setVisible(true);lyr_jalandesakotakulon_2.setVisible(true);lyr_ggdesakotakulon_3.setVisible(true);lyr_bangunandesakotakulon_4.setVisible(true);lyr_kantordesakotakulon_5.setVisible(true);lyr_tempatibadah_6.setVisible(true);lyr_sungaikotakulon_7.setVisible(true);
var layersList = [lyr_hutankotakulon_0,lyr_DesaIndonesia_1,lyr_jalandesakotakulon_2,lyr_ggdesakotakulon_3,lyr_bangunandesakotakulon_4,lyr_kantordesakotakulon_5,lyr_tempatibadah_6,lyr_sungaikotakulon_7];
lyr_hutankotakulon_0.set('fieldAliases', {'id': 'id', });
lyr_DesaIndonesia_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_jalandesakotakulon_2.set('fieldAliases', {'id': 'id', 'nama_jln': 'nama_jln', });
lyr_ggdesakotakulon_3.set('fieldAliases', {'id': 'id', 'nama_gg': 'nama_gg', });
lyr_bangunandesakotakulon_4.set('fieldAliases', {'id': 'id', 'nama_bgn': 'nama_bgn', 'foto': 'foto', 'Foto_1': 'Foto_1', });
lyr_kantordesakotakulon_5.set('fieldAliases', {'id': 'id', 'nm_kantor': 'nm_kantor', 'foto': 'foto', });
lyr_tempatibadah_6.set('fieldAliases', {'id': 'id', 'nm_ibdh': 'nm_ibdh', });
lyr_sungaikotakulon_7.set('fieldAliases', {'id': 'id', 'nm_sungai': 'nm_sungai', });
lyr_hutankotakulon_0.set('fieldImages', {'id': '', });
lyr_DesaIndonesia_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_jalandesakotakulon_2.set('fieldImages', {'id': 'TextEdit', 'nama_jln': 'TextEdit', });
lyr_ggdesakotakulon_3.set('fieldImages', {'id': 'TextEdit', 'nama_gg': 'TextEdit', });
lyr_bangunandesakotakulon_4.set('fieldImages', {'id': '', 'nama_bgn': '', 'foto': '', 'Foto_1': '', });
lyr_kantordesakotakulon_5.set('fieldImages', {'id': '', 'nm_kantor': '', 'foto': '', });
lyr_tempatibadah_6.set('fieldImages', {'id': '', 'nm_ibdh': '', });
lyr_sungaikotakulon_7.set('fieldImages', {'id': 'TextEdit', 'nm_sungai': 'TextEdit', });
lyr_hutankotakulon_0.set('fieldLabels', {'id': 'no label', });
lyr_DesaIndonesia_1.set('fieldLabels', {'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_jalandesakotakulon_2.set('fieldLabels', {'id': 'no label', 'nama_jln': 'no label', });
lyr_ggdesakotakulon_3.set('fieldLabels', {'id': 'no label', 'nama_gg': 'no label', });
lyr_bangunandesakotakulon_4.set('fieldLabels', {'id': 'no label', 'nama_bgn': 'no label', 'foto': 'no label', 'Foto_1': 'no label', });
lyr_kantordesakotakulon_5.set('fieldLabels', {'id': 'no label', 'nm_kantor': 'no label', 'foto': 'no label', });
lyr_tempatibadah_6.set('fieldLabels', {'id': 'no label', 'nm_ibdh': 'no label', });
lyr_sungaikotakulon_7.set('fieldLabels', {'id': 'no label', 'nm_sungai': 'no label', });
lyr_sungaikotakulon_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});