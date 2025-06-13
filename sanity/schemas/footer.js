export default {
    name: 'footer',
    title: 'Footer',
    type: 'document',
    fields: [
        {
            name: 'text',
            title: 'Text',
            type: 'text',
        },
        {
            name: 'formTitle',
            title: 'Form Title',
            type: 'text',
        },
        {
            name: 'social',
            title: 'Social',
            type: 'object',
            fields: [
                {
                    name: 'instagram',
                    title: 'Instagram',
                    type: 'url',
                    validation: Rule => Rule.required()
                },
                {
                    name: 'youtube',
                    title: 'YouTube',
                    type: 'url',
                    validation: Rule => Rule.required()
                },
                {
                    name: 'facebook',
                    title: 'Facebook',
                    type: 'url',
                    validation: Rule => Rule.required()
                },
                {
                    name: 'tiktok',
                    title: 'Tik Tok',
                    type: 'url',
                    validation: Rule => Rule.required()
                },
                {
                    name: 'spotify',
                    title: 'Spotify',
                    type: 'url',
                    validation: Rule => Rule.required()
                },
                {
                    name: 'email',
                    title: 'Email',
                    type: 'string',
                    validation: Rule => Rule.required()
                },
            ]
        },
        {
            name: "privacyPolicy",
            title: "Privacy Policy",
            type: "file",
            options: {
              accept: ".pdf",
            },
        },
        {
            name: "termsAndConditions",
            title: "Terms and Conditions",
            type: "file",
            options: {
              accept: ".pdf",
            },
        },
    ],
};
