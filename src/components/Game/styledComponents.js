import styled from 'styled-components'
export const AppContainer = styled.div`
  background-color: #223a5f;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
`

export const ScoreContainer = styled.div`
  border: 2px solid #ffffff;
  border-radius: 10px;
  padding: 15px 30px;
  width: 80%;
  max-width: 600px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const ScoreNamesContainer = styled.div`
  max-width: 150px;
`
export const ScoreName = styled.h1`
  font-family: 'Bree Serif';
  color: #ffffff;
  font-size: 20px;
  font-weight: 500;
  margin: 0;
  line-height: 1.2;
`
export const ScoreBoard = styled.div`
  background-color: #ffffff;
  border-radius: 10px;
  padding: 10px 30px;
  display: flex;
  flex-direction: column;
  align-items: center;
`
export const ScoreText = styled.p`
  font-family: 'Bree Serif';
  color: #223a5f;
  font-size: 22px;
  margin: 0;
`

export const ScoreValue = styled.p`
  font-family: 'Roboto';
  color: #223a5f;
  font-size: 36px;
  font-weight: 700;
  margin: 0;
`

export const GameViewContainer = styled.div`
  flex-grow: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 80%;
  max-width: 600px;
  margin-top: 50px;
`

export const ChoicesList = styled.ul`
  list-style-type: none;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
`

export const ChoiceButton = styled.button`
  background-color: transparent;
  border: none;
  cursor: pointer;
  margin: 10px;
`

export const ChoiceImage = styled.img`
  width: 150px;
  height: 150px;
  @media (max-width: 576px) {
    width: 100px;
    height: 100px;
  }
`

export const RulesButton = styled.button`
  align-self: flex-end;
  background-color: #ffffff;
  color: #223a5f;
  font-family: 'Bree Serif';
  font-size: 16px;
  padding: 8px 16px;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  margin-top: 20px;
`

export const PopupContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #ffffff;
  padding: 20px;
  border-radius: 8px;
`

export const CloseButton = styled.button`
  align-self: flex-end;
  background-color: transparent;
  border: none;
  cursor: pointer;
  font-size: 24px;
  color: #223a5f;
`

export const RulesImage = styled.img`
  width: 90%;
  max-width: 500px;
`

export const GameResultsContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
`

export const ChoicesRow = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  max-width: 450px;
`

export const ChoiceContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const ChoiceLabel = styled.p`
  font-family: 'Roboto';
  color: #ffffff;
  font-size: 20px;
  font-weight: 500;
`

export const ResultText = styled.p`
  font-family: 'Roboto';
  color: #ffffff;
  font-size: 28px;
  font-weight: 700;
  margin-top: 20px;
`

export const PlayAgainButton = styled.button`
  background-color: #ffffff;
  color: #223a5f;
  font-family: 'Bree Serif';
  font-size: 16px;
  padding: 10px 30px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  margin-top: 10px;
`
