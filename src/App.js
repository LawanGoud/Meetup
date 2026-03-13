import {Component} from 'react'
import {BrowserRouter, Switch, Route} from 'react-router-dom'

import Home from './components/Home'
import Register from './components/Register'
import NotFound from './components/NotFound'

import MeetupContext from './context/MeetupContext'
import './App.css'

// These are the lists used in the application. You can move them to any component needed.
const topicsList = [
  {
    id: 'ARTS_AND_CULTURE',
    displayText: 'Arts and Culture',
  },
  {
    id: 'CAREER_AND_BUSINESS',
    displayText: 'Career and Business',
  },
  {
    id: 'EDUCATION_AND_LEARNING',
    displayText: 'Education and Learning',
  },
  {
    id: 'FASHION_AND_BEAUTY',
    displayText: 'Fashion and Learning',
  },
  {
    id: 'GAMES',
    displayText: 'Games',
  },
]

class App extends Component {
  state = {
    name: '',
    topic: topicsList[0].id,
    isRegistered: false,
  }

  registerUser = (name, topic) => {
    this.setState({
      name,
      topic,
      isRegistered: true,
    })
  }

  render() {
    const {name, topic, isRegistered} = this.state

    return (
      <MeetupContext.Provider
        value={{
          name,
          topic,
          isRegistered,
          registerUser: this.registerUser,
          topicsList,
        }}
      >
        <BrowserRouter>
          <Switch>
            <Route exact path="/" component={Home} />
            <Route path="/register" component={Register} />
            <Route component={NotFound} />
          </Switch>
        </BrowserRouter>
      </MeetupContext.Provider>
    )
  }
}

export default App
