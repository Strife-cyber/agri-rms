package org.smarteis.agrirmsbackend.controller

import org.smarteis.agrirmsbackend.model.Activity
import org.smarteis.agrirmsbackend.service.ActivityService
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api")
class ActivityController(
    private val activityService: ActivityService
) {

    @GetMapping("/activities")
    fun getActivities(): ResponseEntity<List<Activity>> {
        return ResponseEntity.ok(activityService.getActivities())
    }

    @PostMapping("/activities")
    fun createActivity(@RequestBody activity: Activity): ResponseEntity<Activity> {
        return ResponseEntity.ok(activityService.createActivity(activity))
    }
}
