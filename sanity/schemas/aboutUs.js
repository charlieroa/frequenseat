export default {
    name: 'aboutUs',
    title: 'About Us',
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
            name: 'ourPurpose',
            title: 'Our Purpose',
            type: 'object',
            fields: [
                {
                    name: 'image',
                    title: 'Image',
                    type: 'image',
                    options: {
                        hotspot: true
                    },
                    fields: [
                        {
                            name: 'alt',
                            title: 'Descriptive text',
                            type: 'string',
                            validation: Rule => Rule.required()
                        }
                    ]
                },
                {
                    name: 'title',
                    title: 'Title',
                    type: 'text',
                },
                {
                    name: 'about',
                    title: 'About',
                    type: 'text',
                },
                {
                    name: 'list',
                    title: 'List',
                    type: 'text',
                }
            ]
        },
        {
            name: 'whyMiami',
            title: 'Why Miami',
            type: 'object',
            fields: [
                {
                    name: 'image',
                    title: 'Image',
                    type: 'image',
                    options: {
                        hotspot: true
                    },
                    fields: [
                        {
                            name: 'alt',
                            title: 'Descriptive text',
                            type: 'string',
                            validation: Rule => Rule.required()
                        }
                    ]
                },
                {
                    name: 'title',
                    title: 'Title',
                    type: 'text',
                },
                {
                    name: 'about',
                    title: 'About',
                    type: 'text',
                },
                {
                    name: 'list',
                    title: 'List',
                    type: 'text',
                }
            ]
        },
        {
            name: 'ourTeam',
            title: 'Our Team',
            type: 'object',
            fields: [
                {
                    name: 'image',
                    title: 'Image',
                    type: 'image',
                    options: {
                        hotspot: true
                    },
                    fields: [
                        {
                            name: 'alt',
                            title: 'Descriptive text',
                            type: 'string',
                            validation: Rule => Rule.required()
                        }
                    ]
                },
                {
                    name: 'title',
                    title: 'Title',
                    type: 'text',
                },
                {
                    name: 'about',
                    title: 'About',
                    type: 'text',
                },
                {
                    name: 'list',
                    title: 'List',
                    type: 'text',
                },
                {
                    name: 'button',
                    title: 'Button',
                    type: 'object',
                    fields: [
                        {
                            name: 'text',
                            title: 'Text',
                            type: 'text',
                        },
                        {
                            name: 'url',
                            title: 'URL',
                            type: 'url',
                            validation: Rule => Rule.required()
                        },
                    ]
                },
            ]
        },
    ],
};