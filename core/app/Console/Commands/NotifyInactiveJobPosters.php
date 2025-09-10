<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Carbon;
use App\Notifications\JobPostedNotification;


#[AsScheduled('daily')] 
class NotifyInactiveJobPosters extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'app:notify-inactive-job-posters';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Send notification to users who haven’t posted a job in 15 days after registration or last login';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $cutoff = Carbon::now()->subDays(15);

        $users = User::whereDate('created_at', '<=', $cutoff)
            ->whereDoesntHave('jobPosts', function ($query) use ($cutoff) {
                $query->where('created_at', '>=', $cutoff);
            })
            ->get();


        foreach ($users as $user) {
            $user->notify(new JobPostedNotification()); // null job
        }

        $this->info("Notified {$users->count()} inactive users.");
    }
}
