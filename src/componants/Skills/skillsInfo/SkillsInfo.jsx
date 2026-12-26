import React from 'react'
import './SkillsInfo.css'

const SkillsInfo = ({heading, skills}) => {
  return (
    <div className='skills-info-card'>
      <h6>{heading}</h6>
      <div className='skills-info-content'>
        {skills.map((item, index) => (
          <React.Fragment key={`skill_${index}`}>
            <div className='skill-info'>
              <p>{item.skill}</p>
              <p className='percentage'>{item.percentage}</p>
            </div>
            {item.percentage && item.bar !== false ? (
              <div className='skill-progress-bg'>
                <div className='skill-progress' style={{ width: item.percentage }} />
              </div>
            ) : (
              <div className='skill-divider' />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}

export default SkillsInfo
