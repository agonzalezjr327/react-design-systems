import { useState } from 'react'

import Button from '../components/Button/Button'
import Card from '../components/Card/Card'
import Input from '../components/Input/Input'
import Modal from '../components/Modal/Modal'

const Home = () => {

  // React state
  const [open, setOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-5xl font-bold mb-10">
        React Design System
      </h1>

      {/* Buttons */}
      <div className="flex gap-4 mb-10">

        <Button variant="primary">
          Primary
        </Button>

        <Button variant="danger">
          Danger
        </Button>

        <Button variant="secondary">
          Secondary
        </Button>
      </div>

      {/* Card */}
      <div className="mb-10">
        <Card
          title="Reusable Card"
          description="This card component can be reused across the entire application."
        />
      </div>

      {/* Input */}
      <div className="max-w-md mb-10">
        <Input placeholder="Enter your name" />
      </div>

      {/* Modal */}
      <Button onClick={() => setOpen(true)}>
        Open Modal
      </Button>

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
      />
    </div>
  )
}

export default Home