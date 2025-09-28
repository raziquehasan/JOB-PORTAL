import React from 'react'
import LatestJobCards from './LatestJobCards'
import { useSelector } from 'react-redux'

const LatestJobs = () => {
    const { allJobs } = useSelector(store => store.job)
    
    // Dummy jobs data for display
    const dummyJobs = [
        {
            _id: "1",
            title: "Frontend Developer",
            description: "Build amazing user interfaces with React.js and modern web technologies",
            requirements: ["React.js", "JavaScript", "HTML/CSS", "Tailwind CSS"],
            salary: 800000,
            location: "Bangalore",
            jobType: "Full-time",
            experienceLevel: 2,
            position: 3,
            company: {
                _id: "comp1",
                name: "Google",
                logo: "https://logo.clearbit.com/google.com"
            },
            createdAt: "2024-01-15"
        },
        {
            _id: "2", 
            title: "Backend Developer",
            description: "Develop scalable server-side applications using Node.js and databases",
            requirements: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
            salary: 900000,
            location: "Mumbai",
            jobType: "Full-time", 
            experienceLevel: 3,
            position: 2,
            company: {
                _id: "comp2",
                name: "Microsoft",
                logo: "https://logo.clearbit.com/microsoft.com"
            },
            createdAt: "2024-01-14"
        },
        {
            _id: "3",
            title: "Full Stack Developer", 
            description: "Work on both frontend and backend technologies to build complete web applications",
            requirements: ["React.js", "Node.js", "MongoDB", "JavaScript", "TypeScript"],
            salary: 1200000,
            location: "Delhi",
            jobType: "Full-time",
            experienceLevel: 4,
            position: 1,
            company: {
                _id: "comp3", 
                name: "Amazon",
                logo: "https://logo.clearbit.com/amazon.com"
            },
            createdAt: "2024-01-13"
        },
        {
            _id: "4",
            title: "Data Scientist",
            description: "Analyze complex data sets and build machine learning models for business insights",
            requirements: ["Python", "Machine Learning", "SQL", "Pandas", "TensorFlow"],
            salary: 1500000,
            location: "Hyderabad", 
            jobType: "Full-time",
            experienceLevel: 3,
            position: 2,
            company: {
                _id: "comp4",
                name: "Netflix",
                logo: "https://logo.clearbit.com/netflix.com"
            },
            createdAt: "2024-01-12"
        },
        {
            _id: "5",
            title: "React Developer",
            description: "Specialize in React.js development and create dynamic user interfaces",
            requirements: ["React.js", "Redux", "JavaScript", "CSS3", "Git"],
            salary: 700000,
            location: "Pune",
            jobType: "Full-time",
            experienceLevel: 2,
            position: 4,
            company: {
                _id: "comp5",
                name: "Flipkart", 
                logo: "https://logo.clearbit.com/flipkart.com"
            },
            createdAt: "2024-01-11"
        },
        {
            _id: "6",
            title: "DevOps Engineer",
            description: "Manage cloud infrastructure and deployment pipelines for scalable applications",
            requirements: ["AWS", "Docker", "Kubernetes", "CI/CD", "Linux"],
            salary: 1100000,
            location: "Chennai",
            jobType: "Full-time",
            experienceLevel: 4,
            position: 1,
            company: {
                _id: "comp6",
                name: "Zomato",
                logo: "https://logo.clearbit.com/zomato.com"
            },
            createdAt: "2024-01-10"
        }
    ]
    
    // Combine real jobs with dummy jobs for better display
    const jobsToShow = [...allJobs, ...dummyJobs]
    
    console.log("All jobs from Redux:", allJobs);
    console.log("Jobs to show:", jobsToShow);

    return (
        <div className='max-w-7xl mx-auto my-20'>
            <h1 className='text-4xl font-bold'>
                <span className='text-[#6A38C2]'>Latest & Top </span> Job Openings
            </h1>
            <div className='grid grid-cols-3 gap-4 my-5'>
                {
                    jobsToShow?.slice(0, 6).map((job) => <LatestJobCards key={job._id} job={job} />)
                }
            </div>
        </div>
    )
}

export default LatestJobs
