'use client'

import { useState } from 'react'
import styles from './collaboration-form.module.scss'

type ProjectType = 'ui' | 'system' | 'ai'

type CollaborationFormProps = {
  onSubmit?: (data: FormData) => void
}

const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbxAoa96Q8rWuFiblNJL5DeEK-gvAa3d5brqrFlB_6ZHJkFzeIk-EKUw2A84x2g_wvzI/exec'

export const CollaborationForm = ({ onSubmit }: CollaborationFormProps) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '' as ProjectType | '',
    vision: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState<string>('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    // Validate required fields
    if (!formData.name || !formData.email || !formData.projectType || !formData.vision) {
      setSubmitStatus('error')
      setErrorMessage('Please fill in all required fields')
      return
    }

    setIsSubmitting(true)
    setSubmitStatus('idle')
    setErrorMessage('')

    try {
      const form = e.target as HTMLFormElement
      const formDataToSend = new FormData(form)

      // Map form field names to match Google Script expected fields
      formDataToSend.set('project_type', formData.projectType)
      // Map 'vision' field to 'message' for Google Script
      if (formDataToSend.has('vision')) {
        formDataToSend.set('message', formDataToSend.get('vision') as string)
        formDataToSend.delete('vision')
      }

      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: formDataToSend,
      })

      // With no-cors mode, we can't read the response
      // If fetch completes without error, consider it successful
      setIsSubmitting(false)
      setSubmitStatus('success')

      // Reset form after successful submission
      setFormData({
        name: '',
        email: '',
        projectType: '' as ProjectType | '',
        vision: '',
      })

      // Call optional onSubmit callback
      onSubmit?.(formDataToSend)

      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle')
      }, 5000)
    } catch (error) {
      setIsSubmitting(false)
      setSubmitStatus('error')
      setErrorMessage(
        error instanceof Error ? error.message : 'Failed to submit form. Please try again.',
      )

      // Reset error message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle')
        setErrorMessage('')
      }, 5000)
    }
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
            <label className={styles.fieldLabel}>&gt; input.NAME:</label>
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
            <label className={styles.fieldLabel}>&gt; input.EMAIL:</label>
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
            <label className={styles.fieldLabel}>&gt; select.PROJECT_TYPE:</label>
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
            <label className={styles.fieldLabel}>&gt; textarea.THE_VISION:</label>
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

          <button type="submit" className={styles.submitButton} disabled={isSubmitting}>
            {isSubmitting ? '[ PROCESSING... ]' : '[ EXECUTE_REQUEST( ) ]'}
          </button>
        </form>

        {submitStatus === 'success' && (
          <div className={`${styles.snackbar} ${styles.snackbarSuccess}`}>
            <span className={styles.snackbarMessage}>
              &gt; Status: Request submitted successfully.
            </span>
          </div>
        )}

        {submitStatus === 'error' && errorMessage && (
          <div className={`${styles.snackbar} ${styles.snackbarError}`}>
            <span className={styles.snackbarMessage}>&gt; Error: {errorMessage}</span>
          </div>
        )}
      </div>
    </section>
  )
}
