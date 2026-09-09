import Herobanner from './herobanner.jsx'
import Top10 from './top10.jsx'
import Trending from './trending_today.jsx'
import TopRated from './top.jsx'
import Comedy from './Comedy.jsx'

const homepage = () => {
  return (
    <div>

      <Herobanner />
      <Top10 />
      <Trending />
      <TopRated />
      <Comedy />

    </div>
  )
}

export default homepage
