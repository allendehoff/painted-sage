# Testimonial photos

Put photos for client stories in this folder, then import them at the top of
`src/content/site.ts` and use them in `testimonialsPage.stories`. For example:

```ts
import duke from '../assets/testimonials/duke.jpg';
// ...
images: [{ src: duke, alt: 'Duke walking on the trail after surgery' }],
```

Tip: phone photos are often huge. About 1600px wide is plenty for the website.
