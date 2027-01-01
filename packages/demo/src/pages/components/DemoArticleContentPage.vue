<script setup lang="ts">
import { toDemoPicture } from '../../composables/useDemoPictures'

const html = `
<p>The new crossing was opened on <strong>Saturday</strong>. Read the <a href="#plan">full plan</a> of the city.</p>
<h2>Why it matters</h2>
<p>It shortens the way to the centre by twenty minutes.</p>
<ul><li>Two lanes for cars</li><li>A separate lane for cyclists</li></ul>
<blockquote><p>We waited for this bridge for ten years.</p></blockquote>
<h3>Numbers</h3>
<table><tr><th>Length</th><th>Width</th><th>Cost</th><th>Builders</th></tr><tr><td>840 m</td><td>18 m</td><td>$64m</td><td>320</td></tr></table>
<pre><code>const veryLongLineOfCodeThatMustScrollInsideItsOwnBlockInsteadOfWideningThePage = true</code></pre>
<figure><img src="${toDemoPicture(4)}" alt="View of the bridge"><figcaption>View from the left bank</figcaption></figure>
`
const unsafe = '<p>Injected handlers are removed.</p><img src="x"onerror="document.body.dataset.xss=1"><a href="javascript:void(0)">dangerous link</a><script>document.body.dataset.xss=1<' + '/script>'
</script>

<template>
  <D1Page label="ArticleContent">
    <D1Section description="Typography of the article body: HTML from a CMS or slot content.">
      <D1Group label="HTML of a CMS">
        <div class="demo-article-content-page__wide" data-testid="demo-article-content-html"><D1ArticleContent :html="html"/></div>
      </D1Group>
      <D1Group label="Narrow column: tables and code scroll themselves">
        <div class="demo-article-content-page__box"><D1ArticleContent :html="html"/></div>
      </D1Group>
      <D1Group label="Dangerous markup is removed">
        <div class="demo-article-content-page__box" data-testid="demo-article-content-unsafe"><D1ArticleContent :html="unsafe"/></div>
      </D1Group>
      <D1Group label="Slot content and skeleton">
        <div class="demo-article-content-page__box"><D1ArticleContent><h2>Slot title</h2><p>Text passed through the default slot.</p></D1ArticleContent></div>
        <div class="demo-article-content-page__box"><D1Skeleton active><D1ArticleContent :html="html" is-skeleton/></D1Skeleton></div>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-article-content-page {
  &__box {
    width: 360px;
    max-width: 100%;
  }

  &__wide {
    width: 720px;
    max-width: 100%;
  }
}
</style>
