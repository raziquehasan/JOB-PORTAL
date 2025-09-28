import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { setAllAppliedJobs } from '@/redux/jobSlice'
import axios from 'axios'

const APPLICATION_API_END_POINT = 'http://localhost:8000/api/v1/application'

const useGetAppliedJobs = () => {
    const dispatch = useDispatch()

    useEffect(() => {
        const fetchAppliedJobs = async () => {
            try {
                const res = await axios.get(`${APPLICATION_API_END_POINT}/get`, { withCredentials: true })
                if (res.data.success) {
                    dispatch(setAllAppliedJobs(res.data.application))
                }
            } catch (error) {
                console.log(error)
            }
        }
        fetchAppliedJobs()
    }, [dispatch])
}

export default useGetAppliedJobs
