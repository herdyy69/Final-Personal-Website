import React from 'react'

import './index.scss'

const baseClass = 'before-dashboard'

const BeforeDashboard: React.FC = () => {
  return (
    <section className={baseClass}>
      <div className={`${baseClass}__panel`}>
        <div className={`${baseClass}__content`}>
          <p className={`${baseClass}__eyebrow`}>Welcome</p>
          <h2>Start building your content</h2>
          <p className={`${baseClass}__description`}>
            This is a clean template. Start by creating pages and content in the collections below.
          </p>
        </div>
      </div>

      <div className={`${baseClass}__details`}>
        <div>
          <h3>Getting Started</h3>
          <ul>
            <li>Create pages in the Pages collection</li>
            <li>Upload media files in the Media collection</li>
            <li>Customize blocks in the block system</li>
          </ul>
        </div>
        <div>
          <h3>Next Steps</h3>
          <p>
            Visit the public site to see your content or jump into Payload collections to start
            creating. Customize blocks and components as needed.
          </p>
        </div>
      </div>
    </section>
  )
}

export default BeforeDashboard
