import { useState } from 'react'

const BlogPage = ({ texts }) => {
    const [isFavorite, setIsFavorite] = useState(false)

    const toggleFavorite = () => {
        setIsFavorite(!isFavorite)
    }

    return (
        <div className='bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl flex flex-col hover:cursor-pointer hover:scale-102 transition-all duration-150'>
            <img src={texts.Image} alt={texts.title} className='w-full h-56 object-cover select-none' />

            <div className='p-6 flex flex-col flex-1'>

                <p className='text-gray-500 font-semibold underline text-lg'>Title:</p>
                <h2 className='text-xl font-bold mb-2 text-gray-800'>{texts.title}</h2>

                <p className='text-gray-500 font-semibold underline text-md mt-3'>Description:</p>
                <p className='text-gray-800 italic text-sm mb-3'>{texts.description}</p>

                <p className='text-gray-500 font-semibold underline text-md mt-3'>Content:</p>
                <p className='text-gray-800 mb-4 line-clamp-3'>{texts.content}</p>

                <div className='flex items-center justify-between mt-11'>
                    <div className='flex items-center gap-2'>
                        <p className='text-gray-500 font-semibold underline text-md'>Author:</p>
                        <span className='text-gray-400 text-xs font-semibold'>By {texts.author}</span>
                    </div>
                    <button 
                        onClick={toggleFavorite}
                        className={`text-xl transition-all duration-150 ${isFavorite ? 'text-red-500' : 'text-gray-300 hover:text-red-500'}`}
                    >
                        {isFavorite ? '❤️' : '🤍'}
                    </button>
                </div>

                <button className='mt-auto select-none bg-violet-700 hover:bg-violet-600 text-white font-semibold py-2 px-6 rounded-lg w-full hover:scale-102 hover:cursor-pointer transition-all duration-150 active:scale-95'>
                    - Read Right Now -
                </button>
            </div>
        </div>
    ) 
}

export default BlogPage