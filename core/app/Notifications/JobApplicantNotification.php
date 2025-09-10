<?php

namespace App\Notifications;

use App\Models\JobPost;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;

class JobApplicantNotification extends Notification
{
    protected $job;

    public function __construct(JobPost $job)
    {
        $this->job = $job;
    }

    public function via($notifiable)
    {
        return ['database'];
    }

    public function toDatabase($notifiable)
    {
        return [
            'title' => 'Job Application',
            'job_id' => $this->job->id,
            'message' => "Job application sent for : {$this->job->title}",
        ];
    }
}
