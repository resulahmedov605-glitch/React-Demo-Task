import BlogPage from "./components/BlogCart"

const App = () => {

  const Texts = [
    {
      id: 1,
      Image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z2FyZGVufGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60',
      title: 'How to Grow a Garden',
      description: 'Master the art of gardening',
      content: 'Learn the basics of gardening and how to grow your own plants. From soil preparation to watering schedules, we cover everything you need to know.',
      author: 'Sarah Johnson'
    },
    {
      id: 2,
      Image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWVkaXRhdGlvbnxlbnwwfHwwfHx8MA==&auto=format&fit=crop&w=500&q=60',
      title: 'The Benefits of Meditation',
      description: 'Find inner peace through meditation',
      content: 'Discover the mental and physical benefits of meditation and how to get started. Learn various techniques to calm your mind.',
      author: 'Michael Chen'
    },
    {
      id: 3,
      Image: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGVhbHRoeSUyMGZvb2R8ZW58MHx8MHx8fDA=&auto=format&fit=crop&w=500&q=60',
      title: '10 Healthy Recipes for a Balanced Diet',
      description: 'Delicious recipes for healthy living',
      content: 'Try these delicious and nutritious recipes to maintain a balanced diet. Perfect for beginners and experienced cooks alike.',
      author: 'Emma Williams'
    },
    {
      id: 4,
      Image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dHJhdmVsfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60',
      title: 'The Ultimate Guide to Traveling on a Budget',
      description: 'Travel smart without breaking the bank',
      content: 'Learn how to travel the world without breaking the bank with these budget-friendly tips. Explore amazing destinations affordably.',
      author: 'James Anderson'
    },
    {
      id: 5,
      Image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bWluZGZ1bG5lc3N8ZW58MHx8MHx8fDA=&auto=format&fit=crop&w=500&q=60',
      title: 'The Art of Mindfulness',
      description: 'Embrace mindfulness in daily life',
      content: 'Explore the practice of mindfulness and how it can improve your overall well-being. Transform your daily routine.',
      author: 'Lisa Martinez'
    },
    {
      id: 6,
      Image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Zml0bmVzc3xlbnwwfHwwfHx8MA==&auto=format&fit=crop&w=500&q=60',
      title: 'The Benefits of Regular Exercise',
      description: 'Stay fit and healthy with exercise',
      content: 'Discover the numerous benefits of regular exercise and how to incorporate it into your daily routine. Build a stronger you.',
      author: 'David Thompson'
    },
    {
      id: 7,
      Image: 'https://images.unsplash.com/photo-1516214104703-d870798883c5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cG9zaXRpdmUlMjB0aGluayUyMHdhbGt8ZW58MHx8MHx8fDA=&auto=format&fit=crop&w=500&q=60',
      title: 'The Power of Positive Thinking',
      description: 'Transform your mindset positively',
      content: 'Learn how to cultivate a positive mindset and the impact it can have on your life. Change your perspective today.',
      author: 'Rachel Green'
    },
    {
      id: 8,
      Image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Ym9va3N8ZW58MHx8MHx8fDA=&auto=format&fit=crop&w=500&q=60',
      title: 'The Benefits of Reading',
      description: 'Expand your mind through books',
      content: 'Discover the many benefits of reading and how it can enhance your life. Immerse yourself in new worlds and ideas.',
      author: 'Robert Taylor'
    },
    {
      id: 9,
      Image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2xlZXB8ZW58MHx8MHx8fDA=&auto=format&fit=crop&w=500&q=60',
      title: 'The Importance of Sleep',
      description: 'Master the art of better sleep',
      content: 'Learn about the importance of sleep and how to improve your sleep habits for better health. Rest your way to wellness.',
      author: 'Amanda Foster'
    },
    {
      id: 10,
      Image: 'https://images.unsplash.com/photo-1516214104703-d870798883c5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8am91cm5hbHxlbnwwfHwwfHx8MA==&auto=format&fit=crop&w=500&q=60',
      title: 'The Benefits of Journaling',
      description: 'Write your way to self-discovery',
      content: 'Discover the benefits of journaling and how it can help you reflect and grow. Start your journaling journey today.',
      author: 'Christopher Brown'
    }
  ]

  return (
    <div className='w-full bg-gray-200'>
      <nav className='w-full h-16 p-10 bg-violet-500 text-2xl font-semibold text-white flex items-center justify-center'>
        <p>Welcome to the PerfectBlog</p>
      </nav>

      <div className='grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 p-5 min-h-screen h-fit w-full'>
        {
          Texts.map(text => (
            <BlogPage key={text.id} texts={text} />
          ))
        }
      </div>
    </div>
  )
}

export default App 