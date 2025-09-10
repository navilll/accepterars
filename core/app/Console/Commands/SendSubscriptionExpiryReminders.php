<?php

namespace App\Console\Commands;

use Carbon\Carbon;
use Illuminate\Console\Command;
use App\Models\UserSubscriptionTotalLimit;
use App\Notifications\SubscriptionPaymentNotification;

#[AsScheduled('daily')]
class SendSubscriptionExpiryReminders extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'subscriptions:send-expiry-reminders';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Send reminders to users whose subscription will expire in exactly 7 days';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $targetDate = Carbon::now()->addDays(7)->startOfDay();

        // Fetch subscriptions expiring exactly 7 days from now
        $subscriptions = UserSubscriptionTotalLimit::whereDate('end_date', $targetDate)->get();

        foreach ($subscriptions as $sub) {
            if ($sub->user) {
                $sub->user->notify(new SubscriptionPaymentNotification(
                    'Subscription Expiry Reminder',
                    "Your subscription will expire on {$sub->end_date->format('d M Y')}."
                ));
            }
        }

        $this->info('Expiry reminders sent for subscriptions expiring in 7 days.');
    }
}
