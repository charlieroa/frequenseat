export default {
    name: 'floatingIcon',
    title: 'Floating Icon',
    type: 'document',
    fields: [
        
        {
            name: 'url',
            title: 'URL',
            type: 'url',
            validation: Rule => Rule.required()
        },
    ],
};