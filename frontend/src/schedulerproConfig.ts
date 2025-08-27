const schedulerproConfig = {
    barMargin                 : 1,
    rowHeight                 : 60,
    startDate                 : new Date(2025, 9, 20, 6),
    endDate                   : new Date(2025, 9, 20, 20),
    viewPreset                : 'hourAndDay',
    zoomKeepsOriginalTimespan : false,
    resourceImagePath         : 'http://localhost:5173/images/users/',
    project                   : {
        loadUrl  : 'http://localhost:1337/api/load',
        syncUrl  : 'http://localhost:1337/api/sync',
        autoLoad : true,
        autoSync : true
    },
    columns : [{ type : 'resourceInfo' as const, text : 'Name', field : 'name', width : 130 }]
};

export { schedulerproConfig };
