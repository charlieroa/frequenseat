export default {
    name: 'partner',
    title: 'Partner',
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
            name: 'firstBenefit',
            title: 'First Benefit',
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
            ]
        },
        {
            name: 'secondBenefit',
            title: 'Second Benefit',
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
            ]
        },
        {
            name: 'thirdBenefit',
            title: 'Third Benefit',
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
            ]
        },
        {
            name: 'buttonText',
            title: 'Button Text',
            type: 'text',
        },
    ],
};