import React from 'react'

const MeetupContext = React.createContext({
  name: '',
  topic: '',
  isRegistered: false,
  registerUser: () => {},
})

export default MeetupContext
