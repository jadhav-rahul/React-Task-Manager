import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'

import {
  MainDiv,
  FormDiv,
  Heading,
  Heading2,
  TaskForm,
  Descriptionp,
  Labels,
  UserTaskInput,
  TagInputSelection,
  TagOption,
  AddTaskBtn,
  TaskDisplaySec,
  TagfilterList,
  ListItem,
  Description,
  TaskList,
  TaskListItem,
  Tag,
} from './styledComponent'

const tagsList = [
  {optionId: 'HEALTH', displayText: 'Health'},
  {optionId: 'EDUCATION', displayText: 'Education'},
  {optionId: 'ENTERTAINMENT', displayText: 'Entertainment'},
  {optionId: 'SPORTS', displayText: 'Sports'},
  {optionId: 'TRAVEL', displayText: 'Travel'},
  {optionId: 'OTHERS', displayText: 'Others'},
]

class AppContainer extends Component {
  state = {
    tasksTodoList: [],
    taskInput: '',
    selectedTag: tagsList[0].optionId,
    activeFilter: 'ALL', // For filtering tasks
  }

  onChangeTaskInput = event => {
    this.setState({taskInput: event.target.value})
  }

  onChangeTag = event => {
    this.setState({selectedTag: event.target.value})
  }

  onAddTask = event => {
    event.preventDefault()
    const {taskInput, selectedTag} = this.state

    if (taskInput !== '') {
      const newTask = {
        id: uuidv4(),
        todo: taskInput,
        tag: tagsList.find(tag => tag.optionId === selectedTag).displayText,
      }

      this.setState(prevState => ({
        tasksTodoList: [...prevState.tasksTodoList, newTask],
        taskInput: '',
        selectedTag: tagsList[0].optionId,
      }))
    }
  }

  onClickTagFilter = tagId => {
    this.setState(prevState => ({
      activeFilter: prevState.activeFilter === tagId ? 'ALL' : tagId,
    }))
  }

  render() {
    const {tasksTodoList, taskInput, selectedTag, activeFilter} = this.state

    const filteredTasks =
      activeFilter === 'ALL'
        ? tasksTodoList
        : tasksTodoList.filter(
            eachTask =>
              eachTask.tag ===
              tagsList.find(tag => tag.optionId === activeFilter).displayText,
          )

    return (
      <MainDiv>
        <FormDiv>
          <Heading>Create a task!</Heading>
          <TaskForm onSubmit={this.onAddTask}>
            <Labels htmlFor="taskInput">Task</Labels>
            <UserTaskInput
              id="taskInput"
              type="text"
              value={taskInput}
              onChange={this.onChangeTaskInput}
              placeholder="Enter the task here"
            />
            <Labels htmlFor="selectTags">Tags</Labels>
            <TagInputSelection
              id="selectTags"
              value={selectedTag}
              onChange={this.onChangeTag}
            >
              {tagsList.map(eachOpt => (
                <TagOption key={eachOpt.optionId} value={eachOpt.optionId}>
                  {eachOpt.displayText}
                </TagOption>
              ))}
            </TagInputSelection>
            <AddTaskBtn type="submit">Add Task</AddTaskBtn>
          </TaskForm>
        </FormDiv>

        <TaskDisplaySec>
          <Heading2>Tags</Heading2>
          <TagfilterList>
            {tagsList.map(eachTag => (
              <ListItem
                key={eachTag.optionId}
                onClick={() => this.onClickTagFilter(eachTag.optionId)}
                isActive={activeFilter === eachTag.optionId}
              >
                <Description>{eachTag.displayText}</Description>
              </ListItem>
            ))}
          </TagfilterList>

          <Heading2>Tasks</Heading2>
          {filteredTasks.length !== 0 ? (
            <TaskList>
              {filteredTasks.map(eachTask => (
                <TaskListItem key={eachTask.id}>
                  <Descriptionp>{eachTask.todo}</Descriptionp>
                  <Tag>{eachTask.tag}</Tag>
                </TaskListItem>
              ))}
            </TaskList>
          ) : (
            <p>No Tasks Added Yet</p>
          )}
        </TaskDisplaySec>
      </MainDiv>
    )
  }
}

export default AppContainer
