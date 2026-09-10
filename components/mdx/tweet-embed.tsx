import { Tweet } from "react-tweet"

interface TweetEmbedProps {
  id: string
}

export function TweetEmbed({ id }: TweetEmbedProps) {
  return (
    <div className="my-8 flex justify-center" data-theme="light">
      <div className="max-w-lg w-full">
        <Tweet id={id} />
      </div>
    </div>
  )
}
