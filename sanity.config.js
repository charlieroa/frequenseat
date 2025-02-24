/**
 * This configuration is used to for the Sanity Studio that’s mounted on the `/pages/studio/[[...index]].jsx` route
 */

import { visionTool } from '@sanity/vision'
import { defineConfig } from 'sanity'
import { deskTool } from 'sanity/desk'

// Go to https://www.sanity.io/docs/api-versioning to learn how API versioning works
import { apiVersion, dataset, projectId } from './sanity/env'
import { schemaTypes } from './sanity/schemas'

// Define the actions that should be available for singleton documents
const singletonActions = new Set(["publish", "discardChanges", "restore"])

// Define the singleton document types
const singletonTypes = new Set(["hero", "aboutUs", "statistics", "partner", "footer", "floatingIcon"])

export default defineConfig({
  name: 'default',
  title: 'Frequent Seat Sanity Studio',

  basePath: '/studio',
  projectId,
  dataset,

  plugins: [deskTool({
    structure: (S) =>
      S.list()
        .title("Content")
        .items([

          // Our singleton type has a list item with a custom child

          S.listItem()
            .title("Hero")
            .id("hero")
            .child(
              // Instead of rendering a list of documents, we render a single
              // document, specifying the `documentId` manually to ensure
              // that we're editing the single instance of the document
              S.document()
                .title("Settings")
                .schemaType("hero")
                .documentId("hero")
            ),

            S.listItem()
            .title("About Us")
            .id("aboutUs")
            .child(
              // Instead of rendering a list of documents, we render a single
              // document, specifying the `documentId` manually to ensure
              // that we're editing the single instance of the document
              S.document()
                .title("Settings")
                .schemaType("aboutUs")
                .documentId("aboutUs")
            ),

            S.listItem()
            .title("Statistics")
            .id("statistics")
            .child(
              // Instead of rendering a list of documents, we render a single
              // document, specifying the `documentId` manually to ensure
              // that we're editing the single instance of the document
              S.document()
                .title("Settings")
                .schemaType("statistics")
                .documentId("statistics")
            ),

            S.listItem()
            .title("Partner")
            .id("partner")
            .child(
              // Instead of rendering a list of documents, we render a single
              // document, specifying the `documentId` manually to ensure
              // that we're editing the single instance of the document
              S.document()
                .title("Settings")
                .schemaType("partner")
                .documentId("partner")
            ),

            S.listItem()
            .title("Footer")
            .id("footer")
            .child(
              // Instead of rendering a list of documents, we render a single
              // document, specifying the `documentId` manually to ensure
              // that we're editing the single instance of the document
              S.document()
                .title("Settings")
                .schemaType("footer")
                .documentId("footer")
            ),
            S.listItem()
            .title("Floating Icon")
            .id("floatingIcon")
            .child(
              // Instead of rendering a list of documents, we render a single
              // document, specifying the `documentId` manually to ensure
              // that we're editing the single instance of the document
              S.document()
                .title("Settings")
                .schemaType("floatingIcon")
                .documentId("floatingIcon")
            ),

        ]),
  }),
    // visionTool({ defaultApiVersion: apiVersion })
  ],

  schema: {
    types: schemaTypes,

    // Filter out singleton types from the global “New document” menu options
    templates: (templates) =>
      templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
  },

  document: {
    // For singleton types, filter out actions that are not explicitly included
    // in the `singletonActions` list defined above
    actions: (input, context) =>
      singletonTypes.has(context.schemaType)
        ? input.filter(({ action }) => action && singletonActions.has(action))
        : input,
  },
})