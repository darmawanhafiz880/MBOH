var wms_layers = [];

var format_Jalan_Boyolali_0 = new ol.format.GeoJSON();
var features_Jalan_Boyolali_0 = format_Jalan_Boyolali_0.readFeatures(json_Jalan_Boyolali_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jalan_Boyolali_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalan_Boyolali_0.addFeatures(features_Jalan_Boyolali_0);
var lyr_Jalan_Boyolali_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalan_Boyolali_0, 
                style: style_Jalan_Boyolali_0,
                popuplayertitle: 'Jalan_Boyolali',
                interactive: true,
    title: 'Jalan_Boyolali<br />\
    <img src="styles/legend/Jalan_Boyolali_0_0.png" /> Jalan Arteri<br />\
    <img src="styles/legend/Jalan_Boyolali_0_1.png" /> Jalan Kolektor<br />\
    <img src="styles/legend/Jalan_Boyolali_0_2.png" /> Jalan Lain<br />\
    <img src="styles/legend/Jalan_Boyolali_0_3.png" /> Jalan Lokal<br />\
    <img src="styles/legend/Jalan_Boyolali_0_4.png" /> Jalan Setapak<br />\
    <img src="styles/legend/Jalan_Boyolali_0_5.png" /> sumber data segmen jalan dari OSM, sumber data segmen nama jalan dari PU<br />' });
var format_Clipped_1 = new ol.format.GeoJSON();
var features_Clipped_1 = format_Clipped_1.readFeatures(json_Clipped_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Clipped_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Clipped_1.addFeatures(features_Clipped_1);
var lyr_Clipped_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Clipped_1, 
                style: style_Clipped_1,
                popuplayertitle: 'Clipped',
                interactive: true,
                title: '<img src="styles/legend/Clipped_1.png" /> Clipped'
            });
var format_Batas_DesaTanjungsari_2 = new ol.format.GeoJSON();
var features_Batas_DesaTanjungsari_2 = format_Batas_DesaTanjungsari_2.readFeatures(json_Batas_DesaTanjungsari_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Batas_DesaTanjungsari_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Batas_DesaTanjungsari_2.addFeatures(features_Batas_DesaTanjungsari_2);
var lyr_Batas_DesaTanjungsari_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Batas_DesaTanjungsari_2, 
                style: style_Batas_DesaTanjungsari_2,
                popuplayertitle: 'Batas_DesaTanjungsari',
                interactive: true,
                title: '<img src="styles/legend/Batas_DesaTanjungsari_2.png" /> Batas_DesaTanjungsari'
            });
var format_JARINGAN_JALAN_LN_3 = new ol.format.GeoJSON();
var features_JARINGAN_JALAN_LN_3 = format_JARINGAN_JALAN_LN_3.readFeatures(json_JARINGAN_JALAN_LN_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JARINGAN_JALAN_LN_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JARINGAN_JALAN_LN_3.addFeatures(features_JARINGAN_JALAN_LN_3);
var lyr_JARINGAN_JALAN_LN_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JARINGAN_JALAN_LN_3, 
                style: style_JARINGAN_JALAN_LN_3,
                popuplayertitle: 'JARINGAN_JALAN_LN',
                interactive: true,
                title: '<img src="styles/legend/JARINGAN_JALAN_LN_3.png" /> JARINGAN_JALAN_LN'
            });
var group_group1 = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'group1'});
var group_group2 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'group2'});

lyr_Jalan_Boyolali_0.setVisible(true);lyr_Clipped_1.setVisible(true);lyr_Batas_DesaTanjungsari_2.setVisible(true);lyr_JARINGAN_JALAN_LN_3.setVisible(true);
var layersList = [lyr_Jalan_Boyolali_0,lyr_Clipped_1,lyr_Batas_DesaTanjungsari_2,lyr_JARINGAN_JALAN_LN_3];
lyr_Jalan_Boyolali_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'ARHRJL': 'ARHRJL', 'AUTRJL': 'AUTRJL', 'FGSRJL': 'FGSRJL', 'JARRJL': 'JARRJL', 'JPARJL': 'JPARJL', 'KLLRJL': 'KLLRJL', 'KONRJL': 'KONRJL', 'KPMSTR': 'KPMSTR', 'LKONOF': 'LKONOF', 'LKSBSP': 'LKSBSP', 'LKSRTA': 'LKSRTA', 'LLHRRT': 'LLHRRT', 'LOCRJL': 'LOCRJL', 'LBRBHJ': 'LBRBHJ', 'LBRJLN': 'LBRJLN', 'MATRJL': 'MATRJL', 'MEDRJL': 'MEDRJL', 'SPCRJL': 'SPCRJL', 'STARJL': 'STARJL', 'TOLRJL': 'TOLRJL', 'UTKRJL': 'UTKRJL', 'VLCPRT': 'VLCPRT', 'WLYRJL': 'WLYRJL', 'TGL_SK': 'TGL_SK', 'JLNLYG': 'JLNLYG', 'KLSRJL': 'KLSRJL', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_Clipped_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'luas': 'luas', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Batas_DesaTanjungsari_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'luas': 'luas', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_JARINGAN_JALAN_LN_3.set('fieldAliases', {'EKSISTING': 'EKSISTING', 'RENCANA_1': 'RENCANA_1', 'RENCANA': 'RENCANA', 'KEWENANG_1': 'KEWENANG_1', 'SUMBER': 'SUMBER', 'NAMA_RUAS': 'NAMA_RUAS', 'L_2': 'L_2', 'ORDE_1': 'ORDE_1', 'ORDE_2': 'ORDE_2', 'ORDE_3': 'ORDE_3', 'ORDE_4': 'ORDE_4', 'ORDE_5': 'ORDE_5', });
lyr_Jalan_Boyolali_0.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'ARHRJL': 'TextEdit', 'AUTRJL': 'TextEdit', 'FGSRJL': 'TextEdit', 'JARRJL': 'TextEdit', 'JPARJL': 'TextEdit', 'KLLRJL': 'TextEdit', 'KONRJL': 'TextEdit', 'KPMSTR': 'TextEdit', 'LKONOF': 'TextEdit', 'LKSBSP': 'TextEdit', 'LKSRTA': 'TextEdit', 'LLHRRT': 'TextEdit', 'LOCRJL': 'TextEdit', 'LBRBHJ': 'TextEdit', 'LBRJLN': 'TextEdit', 'MATRJL': 'TextEdit', 'MEDRJL': 'TextEdit', 'SPCRJL': 'TextEdit', 'STARJL': 'TextEdit', 'TOLRJL': 'TextEdit', 'UTKRJL': 'TextEdit', 'VLCPRT': 'TextEdit', 'WLYRJL': 'TextEdit', 'TGL_SK': 'TextEdit', 'JLNLYG': 'TextEdit', 'KLSRJL': 'TextEdit', 'SHAPE_Leng': 'TextEdit', });
lyr_Clipped_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'luas': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_Batas_DesaTanjungsari_2.set('fieldImages', {'OBJECTID': '', 'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'KDBBPS': '', 'KDCBPS': '', 'KDCPUM': '', 'KDEBPS': '', 'KDEPUM': '', 'KDPBPS': '', 'KDPKAB': '', 'KDPPUM': '', 'LUASWH': '', 'TIPADM': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'WIADKC': '', 'WIADKK': '', 'WIADPR': '', 'WIADKD': '', 'UUPP': '', 'luas': '', 'SHAPE_Leng': '', 'SHAPE_Area': '', });
lyr_JARINGAN_JALAN_LN_3.set('fieldImages', {'EKSISTING': '', 'RENCANA_1': '', 'RENCANA': '', 'KEWENANG_1': '', 'SUMBER': '', 'NAMA_RUAS': '', 'L_2': '', 'ORDE_1': '', 'ORDE_2': '', 'ORDE_3': '', 'ORDE_4': '', 'ORDE_5': '', });
lyr_Jalan_Boyolali_0.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'ARHRJL': 'no label', 'AUTRJL': 'no label', 'FGSRJL': 'no label', 'JARRJL': 'no label', 'JPARJL': 'no label', 'KLLRJL': 'no label', 'KONRJL': 'no label', 'KPMSTR': 'no label', 'LKONOF': 'no label', 'LKSBSP': 'no label', 'LKSRTA': 'no label', 'LLHRRT': 'no label', 'LOCRJL': 'no label', 'LBRBHJ': 'no label', 'LBRJLN': 'no label', 'MATRJL': 'no label', 'MEDRJL': 'no label', 'SPCRJL': 'no label', 'STARJL': 'no label', 'TOLRJL': 'no label', 'UTKRJL': 'no label', 'VLCPRT': 'no label', 'WLYRJL': 'no label', 'TGL_SK': 'no label', 'JLNLYG': 'no label', 'KLSRJL': 'no label', 'SHAPE_Leng': 'no label', });
lyr_Clipped_1.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'luas': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_Batas_DesaTanjungsari_2.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'luas': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_JARINGAN_JALAN_LN_3.set('fieldLabels', {'EKSISTING': 'no label', 'RENCANA_1': 'no label', 'RENCANA': 'no label', 'KEWENANG_1': 'no label', 'SUMBER': 'no label', 'NAMA_RUAS': 'no label', 'L_2': 'no label', 'ORDE_1': 'no label', 'ORDE_2': 'no label', 'ORDE_3': 'no label', 'ORDE_4': 'no label', 'ORDE_5': 'no label', });
lyr_JARINGAN_JALAN_LN_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});