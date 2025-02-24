export default {
    name: 'statistics',
    title: 'Statistics',
    type: 'document',
    fields: [
        
        {
            name: 'title',
            title: 'Title',
            type: 'text',
        },
        {
            name: 'text',
            title: 'Text',
            type: 'text',
        },
        {
            name: 'firstStatistics',
            title: 'First Statistics',
            type: 'object',
            fields: [
                {
                    name: 'number',
                    title: 'Number',
                    type: 'number',
                },
                {
                    name: 'about',
                    title: 'About',
                    type: 'text',
                },
            ]
        },
        {
            name: 'secondStatistics',
            title: 'Second Statistics',
            type: 'object',
            fields: [
                {
                    name: 'number',
                    title: 'Number',
                    type: 'number',
                },
                {
                    name: 'about',
                    title: 'About',
                    type: 'text',
                },
            ]
        },
        {
            name: 'thirdStatistics',
            title: 'Third Statistics',
            type: 'object',
            fields: [
                {
                    name: 'number',
                    title: 'Number',
                    type: 'number',
                },
                {
                    name: 'about',
                    title: 'About',
                    type: 'text',
                },
            ]
        },
        {
            name: 'buttonText',
            title: 'Button Text',
            type: 'text',
        },
    ],
};