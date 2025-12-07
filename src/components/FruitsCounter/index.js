import {Component} from 'react'
import './index.css'

class FruitsCounter extends Component {
  state = {mCount: 0, bCount: 0}

  onIncrementOfMangoes = () => {
    this.setState(prevState => ({mCount: prevState.mCount + 1}))
  }

  onIncrementOfBananas = () => {
    this.setState(prevState => ({bCount: prevState.bCount + 1}))
  }

  render() {
    const {mCount, bCount} = this.state
    return (
      <div className="fruits-bg-container d-flex flex-column">
        <div className="fruits-card-container">
          <h1 className="main-heading">
            Bob ate <span className="count">{mCount}</span> mangoes{' '}
            <span className="count">{bCount}</span> bananas
          </h1>
          <ul className="fruits-container">
            <li className="list-item">
              <img
                src="https://assets.ccbp.in/frontend/react-js/mango-img.png"
                alt="mango"
                className="fruit-image"
              />
              <button
                type="button"
                className="button"
                onClick={this.onIncrementOfMangoes}
              >
                Eat Mango
              </button>
            </li>
            <li className="list-item">
              <img
                src="https://assets.ccbp.in/frontend/react-js/banana-img.png "
                alt="banana"
                className="fruit-image"
              />
              <button
                type="button"
                className="button"
                onClick={this.onIncrementOfBananas}
              >
                Eat Banana
              </button>
            </li>
          </ul>
        </div>
      </div>
    )
  }
}

export default FruitsCounter
