import {Link} from 'react-router-dom'
import MeetupContext from '../../context/MeetupContext'
import Header from '../Header'

import {
  HomeContainer,
  Heading,
  Description,
  RegisterButton,
  Image,
} from './styledComponents'

const Home = () => (
  <MeetupContext.Consumer>
    {value => {
      const {name, topic, isRegistered, topicsList} = value

      const topicName =
        topicsList?.find(each => each.id === topic)?.displayText || topic

      return (
        <>
          <Header />

          <HomeContainer>
            {!isRegistered && (
              <>
                <Heading>Welcome to Meetup</Heading>
                <Description>Please register for the topic</Description>

                <Link to="/register">
                  <RegisterButton type="button">Register</RegisterButton>
                </Link>
              </>
            )}

            {isRegistered && (
              <>
                <Heading>Hello {name}</Heading>
                <Description>Welcome to {topicName}</Description>
              </>
            )}

            <Image
              src="https://assets.ccbp.in/frontend/react-js/meetup/meetup-img.png"
              alt="meetup"
            />
          </HomeContainer>
        </>
      )
    }}
  </MeetupContext.Consumer>
)

export default Home
