'use client'

import { useState } from 'react'
import styles from './collaboration-form.module.scss'

type ProjectType = 'ui' | 'system' | 'ai'

type CollaborationFormProps = {
  onSubmit?: (data: FormData) => void
}

export const CollaborationForm = ({ onSubmit }: CollaborationFormProps) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '' as ProjectType | '',
    vision: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit?.(new FormData(e.target as HTMLFormElement))
  }

  const handleProjectTypeChange = (type: ProjectType) => {
    setFormData((prev) => ({
      ...prev,
      projectType: prev.projectType === type ? '' : type,
    }))
  }

  return (
    <section className={styles.collaborationForm}>
      <div className={styles.formContainer}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formField}>
            <label className={styles.fieldLabel}>
              &gt; input.NAME:
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              className={styles.terminalInput}
              required
            />
          </div>

          <div className={styles.formField}>
            <label className={styles.fieldLabel}>
              &gt; input.EMAIL:
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
              className={styles.terminalInput}
              required
            />
          </div>

          <div className={styles.formField}>
            <label className={styles.fieldLabel}>
              &gt; select.PROJECT_TYPE:
            </label>
            <div className={styles.projectTypeOptions}>
              <button
                type="button"
                onClick={() => handleProjectTypeChange('ui')}
                className={`${styles.typeToggle} ${formData.projectType === 'ui' ? styles.typeActive : ''}`}
              >
                [ UI/Compro ]
              </button>
              <button
                type="button"
                onClick={() => handleProjectTypeChange('system')}
                className={`${styles.typeToggle} ${formData.projectType === 'system' ? styles.typeActive : ''}`}
              >
                [ System/Dashboard ]
              </button>
              <button
                type="button"
                onClick={() => handleProjectTypeChange('ai')}
                className={`${styles.typeToggle} ${formData.projectType === 'ai' ? styles.typeActive : ''}`}
              >
                [ AI/Exp ]
              </button>
            </div>
          </div>

          <div className={styles.formField}>
            <label className={styles.fieldLabel}>
              &gt; textarea.THE_VISION:
            </label>
            <textarea
              name="vision"
              value={formData.vision}
              onChange={(e) => setFormData((prev) => ({ ...prev, vision: e.target.value }))}
              className={styles.terminalTextarea}
              placeholder="Tell me about the challenge..."
              rows={6}
              required
            />
          </div>

          <button type="submit" className={styles.submitButton}>
            [ EXECUTE_REQUEST( ) ]
          </button>
        </form>
      </div>
    </section>
  )
}
