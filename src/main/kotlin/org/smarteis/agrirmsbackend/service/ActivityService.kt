package org.smarteis.agrirmsbackend.service

import org.smarteis.agrirmsbackend.model.Activity
import org.smarteis.agrirmsbackend.repository.ActivityRepository
import org.springframework.stereotype.Service

@Service
class ActivityService(
    private val activityRepository: ActivityRepository
) {
    fun getActivities(): List<Activity> {
        return activityRepository.findAll()
    }

    fun createActivity(activity: Activity): Activity {
        return activityRepository.save(activity)
    }
}
