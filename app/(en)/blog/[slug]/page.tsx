import Article, { articleMetadata, type ArticleProps } from "@/app/blog/article"

export { generateStaticParams } from "@/app/blog/article"

export function generateMetadata(props: ArticleProps) {
  return articleMetadata(props, "en")
}

export default function Page(props: ArticleProps) {
  return <Article {...props} lang="en" />
}
