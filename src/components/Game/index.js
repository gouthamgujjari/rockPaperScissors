import {Component} from 'react'
import Popup from 'reactjs-popup'
import {RiCloseLine} from 'react-icons/ri'

import {
  AppContainer,
  ScoreContainer,
  ScoreNamesContainer,
  ScoreName,
  ScoreBoard,
  ScoreText,
  ScoreValue,
  GameViewContainer,
  ChoicesList,
  ChoiceButton,
  ChoiceImage,
  RulesButton,
  PopupContainer,
  CloseButton,
  RulesImage,
  GameResultsContainer,
  ChoicesRow,
  ChoiceContainer,
  ChoiceLabel,
  ResultText,
  PlayAgainButton,
} from './styledComponents'

class Game extends Component {
  state = {
    score: 0,
    isPlaying: true,
    userChoiceId: '',
    opponentChoiceId: '',
    gameResult: '',
  }

  onClickPlayAgain = () => {
    this.setState({isPlaying: true})
  }

  onClickChoice = id => {
    const {choicesList} = this.props

    const randIndex = Math.floor(Math.random() * choicesList.length)
    const opponentId = choicesList[randIndex].id
    const userId = id

    let result = ''
    let scoreChange = 0

    if (userId === opponentId) {
      result = 'IT IS DRAW'
      scoreChange = 0
    } else if (userId === 'ROCK') {
      if (opponentId === 'SCISSORS') {
        result = 'YOU WON'
        scoreChange = 1
      } else {
        result = 'YOU LOSE'
        scoreChange = -1
      }
    } else if (userId === 'PAPER') {
      if (opponentId === 'ROCK') {
        result = 'YOU WON'
        scoreChange = 1
      } else {
        result = 'YOU LOSE'
        scoreChange = -1
      }
    } else if (userId === 'SCISSORS') {
      if (opponentId === 'PAPER') {
        result = 'YOU WON'
        scoreChange = 1
      } else {
        result = 'YOU LOSE'
        scoreChange = -1
      }
    }

    this.setState(prevState => ({
      isPlaying: false,
      userChoiceId: userId,
      opponentChoiceId: opponentId,
      gameResult: result,
      score: prevState.score + scoreChange,
    }))
  }

  renderPlayingView = () => {
    const {choicesList} = this.props
    return (
      <ChoicesList>
        {choicesList.map(choice => (
          <li key={choice.id}>
            <ChoiceButton
              data-testid={`${choice.id.toLowerCase()}Button`}
              onClick={() => this.onClickChoice(choice.id)}
            >
              <ChoiceImage src={choice.imageUrl} alt={choice.id} />
            </ChoiceButton>
          </li>
        ))}
      </ChoicesList>
    )
  }

  renderResultsView = () => {
    const {userChoiceId, opponentChoiceId, gameResult} = this.state
    const {choicesList} = this.props

    const userChoiceObj = choicesList.find(c => c.id === userChoiceId)
    const opponentChoiceObj = choicesList.find(c => c.id === opponentChoiceId)

    return (
      <GameResultsContainer>
        <ChoicesRow>
          <ChoiceContainer>
            <ChoiceLabel>YOU</ChoiceLabel>
            <ChoiceImage src={userChoiceObj.imageUrl} alt="your choice" />
          </ChoiceContainer>
          <ChoiceContainer>
            <ChoiceLabel>OPPONENT</ChoiceLabel>
            <ChoiceImage
              src={opponentChoiceObj.imageUrl}
              alt="opponent choice"
            />
          </ChoiceContainer>
        </ChoicesRow>
        <ResultText>{gameResult}</ResultText>
        <PlayAgainButton type="button" onClick={this.onClickPlayAgain}>
          PLAY AGAIN
        </PlayAgainButton>
      </GameResultsContainer>
    )
  }

  render() {
    const {score, isPlaying} = this.state

    return (
      <AppContainer>
        <ScoreContainer>
          <ScoreNamesContainer>
            <ScoreName>
              ROCK
              <br />
              PAPER
              <br />
              SCISSORS
            </ScoreName>
          </ScoreNamesContainer>
          <ScoreBoard>
            <ScoreText>Score</ScoreText>
            <ScoreValue>{score}</ScoreValue>
          </ScoreBoard>
        </ScoreContainer>

        <GameViewContainer>
          {isPlaying ? this.renderPlayingView() : this.renderResultsView()}
        </GameViewContainer>

        <Popup
          modal
          trigger={<RulesButton type="button">Rules</RulesButton>}
          position="center center"
        >
          {close => (
            <PopupContainer>
              <CloseButton type="button" onClick={() => close()}>
                <RiCloseLine />
              </CloseButton>
              <RulesImage
                src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
                alt="rules"
              />
            </PopupContainer>
          )}
        </Popup>
      </AppContainer>
    )
  }
}

export default Game
