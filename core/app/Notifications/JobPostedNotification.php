<?php

namespace App\Notifications;

use App\Models\JobPost;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;

class JobPostedNotification extends Notification
{
    use Queueable;

    protected ?JobPost $job;

    public function __construct(JobPost $job = null) // Accepts null
    {
        $this->job = $job;
    }

    public function via($notifiable)
    {
        return ['database'];
    }

    public function toDatabase($notifiable)
    {
        if ($this->job) {
            return [
                'title' => 'New Job Posted',
                'job_id' => $this->job->id,
                'user_id' => $this->job->user_id,
                'message' => "A new job titled '{$this->job->title}' has been posted.",
            ];
        }

        // Fallback message for reminder-type notifications
        return [
            'title' => 'Job Posting Reminder',
            'job_id' => null,
            'user_id' => $notifiable->id,
            'message' => "You haven't posted any jobs in a while. Create your first job now!",
        ];
    }

    public function toArray($notifiable)
    {
        return $this->toDatabase($notifiable);
    }
}

