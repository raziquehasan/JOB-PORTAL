import React, { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog'
import { Label } from './ui/label'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { Loader2 } from 'lucide-react'
import { useSelector } from 'react-redux'
import axios from 'axios'
import { APPLICATION_API_END_POINT } from '@/utils/constant'
import { toast } from 'sonner'

const ApplyJobModal = ({ open, setOpen, jobId, onApplicationSuccess }) => {
    const [loading, setLoading] = useState(false)
    const { user } = useSelector(store => store.auth)
    const [formData, setFormData] = useState({
        fullName: user?.fullname || '',
        email: user?.email || '',
        phoneNumber: user?.phoneNumber || '',
        address: '',
        coverLetter: '',
        resume: null
    })

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleFileChange = (e) => {
        setFormData(prev => ({
            ...prev,
            resume: e.target.files[0]
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        
        if (!formData.resume) {
            toast.error('Please upload your resume')
            return
        }

        try {
            setLoading(true)
            
            const formDataToSend = new FormData()
            formDataToSend.append('fullName', formData.fullName)
            formDataToSend.append('email', formData.email)
            formDataToSend.append('phoneNumber', formData.phoneNumber)
            formDataToSend.append('address', formData.address)
            formDataToSend.append('coverLetter', formData.coverLetter)
            formDataToSend.append('file', formData.resume)

            const res = await axios.post(`${APPLICATION_API_END_POINT}/apply/${jobId}`, formDataToSend, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                },
                withCredentials: true
            })

            if (res.data.success) {
                toast.success(res.data.message)
                setOpen(false)
                onApplicationSuccess()
                // Reset form
                setFormData({
                    fullName: user?.fullname || '',
                    email: user?.email || '',
                    phoneNumber: user?.phoneNumber || '',
                    address: '',
                    coverLetter: '',
                    resume: null
                })
            }
        } catch (error) {
            console.log('Application submission error:', error)
            console.log('Error response:', error.response?.data)
            console.log('Error status:', error.response?.status)
            toast.error(error.response?.data?.message || 'Application failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="max-w-md">
                <DialogHeader>
                    <DialogTitle>Apply for Job</DialogTitle>
                </DialogHeader>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <Label htmlFor="fullName">Full Name</Label>
                        <Input
                            id="fullName"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleInputChange}
                            required
                        />
                    </div>

                    <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                        />
                    </div>

                    <div>
                        <Label htmlFor="phoneNumber">Phone Number</Label>
                        <Input
                            id="phoneNumber"
                            name="phoneNumber"
                            value={formData.phoneNumber}
                            onChange={handleInputChange}
                            required
                        />
                    </div>

                    <div>
                        <Label htmlFor="address">Address</Label>
                        <Input
                            id="address"
                            name="address"
                            value={formData.address}
                            onChange={handleInputChange}
                            placeholder="Your current address"
                            required
                        />
                    </div>

                    <div>
                        <Label htmlFor="coverLetter">Cover Letter</Label>
                        <textarea
                            id="coverLetter"
                            name="coverLetter"
                            value={formData.coverLetter}
                            onChange={handleInputChange}
                            placeholder="Why are you interested in this position?"
                            className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            rows={3}
                        />
                    </div>

                    <div>
                        <Label htmlFor="resume">Resume (PDF only)</Label>
                        <Input
                            id="resume"
                            name="resume"
                            type="file"
                            accept=".pdf"
                            onChange={handleFileChange}
                            required
                        />
                        {formData.resume && (
                            <p className="text-sm text-green-600 mt-1">
                                Selected: {formData.resume.name}
                            </p>
                        )}
                    </div>

                    <div className="flex gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setOpen(false)}
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={loading}
                            className="flex-1"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Applying...
                                </>
                            ) : (
                                'Submit Application'
                            )}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default ApplyJobModal
