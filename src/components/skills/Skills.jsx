import React from 'react'
import style from "./skills.module.css"

function Skills() {
  return (
    <div className={style.myskills}>
      <h1>My Skills</h1>
      <ul>
        <li>Html</li>
        <li>Css</li>
        <li>Js</li>
        <li>React</li>
      </ul>
    </div>
  )
}

export default Skills
