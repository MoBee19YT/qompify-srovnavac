import type { Article } from '../types'

export default function ArticleCard({ article: a }: { article: Article }) {
  return (
    <a href="#" className="pcard acard">
      <div className="pimg">
        <img src={a.img} alt="" />
      </div>
      <div className="abody">
        <span className="atag">{a.tag}</span>
        <h3>{a.title}</h3>
        <p>{a.text}</p>
      </div>
    </a>
  )
}
