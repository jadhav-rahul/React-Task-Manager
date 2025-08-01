import styled from 'styled-components'

export const MainDiv = styled.div`
  display: flex;
  height: 100vh;
  font-family: roboto;
`

export const FormDiv = styled.div`
  background-color: #1a171d;
  color: #f8f8f8;
  padding: 24px;
  width: 30%;
`

export const Heading = styled.h1`
  color: #f3aa4e;
  font-size: 24px;
`

export const Heading2 = styled.h2`
  font-size: 20px;
  margin-top: 20px;
`

export const TaskForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 10px;
`

export const Labels = styled.label`
  font-weight: bold;
`

export const UserTaskInput = styled.input`
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 5px;
`

export const TagInputSelection = styled.select`
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 5px;
`

export const TagOption = styled.option``

export const AddTaskBtn = styled.button`
  padding: 10px;
  background-color: #f3aa4e;
  color: white;
  border: none;
  width: 160px;
  margin-right: auto;
  margin-left: auto;
  border-radius: 5px;
  cursor: pointer;
`

export const TaskDisplaySec = styled.div`
  background-color: #000000;
  width: 100%;
  color: #f8f8f8;
  padding: 50px 0px 30px 30px;
`

export const TagfilterList = styled.ul`
  list-style: none;
  display: flex;
  gap: 10px;
  padding-left: 0;
`

export const ListItem = styled.li`
  background-color: ${props => (props.isActive ? '#f3aa4e' : 'transparent')};
  color: #ffffff;
  padding: 5px 10px;
  border: 2px solid #f3aa4e;
  border-radius: 5px;
  cursor: pointer;
  user-select: none;
`

export const Description = styled.button`
  background-color: transparent;
  border: 0px;
  color: #f8f8f8;
`

export const Descriptionp = styled.p`
  background-color: transparent;
  border: 0px;
  color: #f8f8f8;
`

export const TaskList = styled.ul`
  list-style: none;
  padding-left: 0;
`

export const TaskListItem = styled.li`
  display: flex;
  align-items: center;
  background: #1a171d;
  padding: 0 10px;
  border-radius: 5px;
`

export const Tag = styled.p`
  background-color: #f3aa4e;
  padding: 3px 6px;
  color: #323f4b;
  margin-left: auto;
  border-radius: 3px;
`
