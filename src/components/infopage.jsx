import sampleimg from '../assets/CPoster.png'

const infopage = () => {
  return (
    <div >
      <img className="w-full h-[80vh] object-cover" src={sampleimg} alt="Sample" />
      <div>

        <div className="p-10 mx-15 text-white flex gap-2 font-semibold text-3xl items-center">
          <div className="w-1 h-6 mt-1 bg-red-600 space-x-1"></div>
          Actors
        </div>

        <div>
          {/* Actors Card */}
        </div>
      </div>
    </div>
  )
}

export default infopage
