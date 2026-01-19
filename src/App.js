import {Component} from 'react'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'

import './App.css'

const choicesList = [
  {
    id: 'ROCK',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rock-image.png',
  },
  {
    id: 'SCISSORS',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/scissor-image.png',
  },
  {
    id: 'PAPER',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/paper-image.png',
  },
]

class RockPaperScissors extends Component {
  state = {
    score: 0,
    isGameInProgress: true,
    myChoice: {},
    opponentChoice: {},
    result: '',
  }

  getResult = (myChoice, opponentChoice) => {
    if (myChoice.id === opponentChoice.id) return 'IT IS DRAW'
    if (
      (myChoice.id === 'ROCK' && opponentChoice.id === 'SCISSORS') ||
      (myChoice.id === 'PAPER' && opponentChoice.id === 'ROCK') ||
      (myChoice.id === 'SCISSORS' && opponentChoice.id === 'PAPER')
    ) {
      return 'YOU WON'
    }
    return 'YOU LOSE'
  }

  getOpponentChoice = () =>
    choicesList[Math.floor(Math.random() * choicesList.length)]

  onClickChoice = id => {
    const myChoice = choicesList.find(each => each.id === id)
    const opponentChoice = this.getOpponentChoice()
    const result = this.getResult(myChoice, opponentChoice)
    this.setState(prev => ({
      score:
        result === 'YOU WON'
          ? prev.score + 1
          : result === 'YOU LOSE'
          ? prev.score - 1
          : prev.score,
      isGameInProgress: false,
      myChoice,
      opponentChoice,
      result,
    }))
  }
  renderGameView = () => (
    <ul className="choices">
      {choicesList.map(each => (
        <li key={each.id}>
          <button
            type="button"
            data-testid={`${each.id.toLowerCase()}Button`}
            onClick={() => this.onClickChoice(each.id)}
          >
            <img src={each.imageUrl} alt={each.id.toLowerCase()} />
          </button>
        </li>
      ))}
    </ul>
  )

  renderResultView = () => {
    const {myChoice, opponentChoice, result} = this.state
    return (
      <div className="result-view">
        <div>
          <p>YOU</p>
          <img src={myChoice.imageUrl} alt="your choice" />
        </div>
        <div>
          <p>OPPONENT</p>
          <img src={opponentChoice.imageUrl} alt="opponent choice" />
        </div>
        <p>{result}</p>
        <button type="button" onClick={this.onPlayAgain}>
          PLAY AGAIN
        </button>
      </div>
    )
  }

  onPlayAgain = () => this.setState({isGameInProgress: true})

  render() {
    const {score, isGameInProgress} = this.state

    return (
      <div className="app-conatiner">
        <div className="score-conatiner">
          <h1 className="main-heading">Rock Paper Scissor</h1>
          <p>Score</p>
          <p style={{fontFamily: 'Roboto'}}>{score}</p>
        </div>

        {isGameInProgress ? this.renderGameView() : this.renderResultView()}

        <div className="popup-conatiner">
          <Popup
            modal
            trigger={<button type="button">Rules</button>}
            className="popup-content"
          >
            {close => (
              <div>
                <button type="button" onClick={() => close()}>
                  Close
                </button>
                <img
                  src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
                  alt="rules"
                />
              </div>
            )}
          </Popup>
        </div>
      </div>
    )
  }
}
export default RockPaperScissors
