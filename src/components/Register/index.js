import {Component} from 'react'
import {withRouter} from 'react-router-dom'
import Header from '../Header'
import MeetupContext from '../../context/MeetupContext'

import {
  PageContainer,
  Image,
  FormContainer,
  Label,
  Input,
  Select,
  Button,
  ErrorText,
  Heading,
} from './styledComponents'

class Register extends Component {
  state = {
    name: '',
    topic: 'ARTS_AND_CULTURE',
    showError: false,
  }

  onChangeName = event => {
    this.setState({
      name: event.target.value,
      showError: false,
    })
  }

  onChangeTopic = event => {
    this.setState({topic: event.target.value})
  }

  onSubmitForm = (event, registerUser) => {
    event.preventDefault()

    const {name, topic} = this.state
    const {history} = this.props

    if (name.trim() === '') {
      this.setState({showError: true})
      return
    }

    registerUser(name, topic)

    history.replace('/')
  }

  render() {
    return (
      <MeetupContext.Consumer>
        {value => {
          const {registerUser, topicsList} = value
          const {name, topic, showError} = this.state

          return (
            <>
              <Header />

              <PageContainer>
                <Image
                  src="https://assets.ccbp.in/frontend/react-js/meetup/website-register-img.png"
                  alt="website register"
                />

                <FormContainer
                  onSubmit={event => this.onSubmitForm(event, registerUser)}
                >
                  <Heading>Let us join</Heading>

                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    type="text"
                    value={name}
                    onChange={this.onChangeName}
                  />

                  <Label htmlFor="topic">Topics</Label>

                  <Select
                    id="topic"
                    value={topic}
                    onChange={this.onChangeTopic}
                  >
                    {topicsList.map(each => (
                      <option key={each.id} value={each.id}>
                        {each.displayText}
                      </option>
                    ))}
                  </Select>

                  <Button type="submit">Register Now</Button>

                  {showError && <ErrorText>Please enter your name</ErrorText>}
                </FormContainer>
              </PageContainer>
            </>
          )
        }}
      </MeetupContext.Consumer>
    )
  }
}

export default withRouter(Register)
