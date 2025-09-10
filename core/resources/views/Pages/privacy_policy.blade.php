@extends('Layouts.webview')

@section('title', 'Privacy Policies')

@section('content')
    <div class="container py-5">
        @if($privacyPolicies)
            <h2>{{ $privacyPolicies->title }}</h2>

            {{-- Render HTML content directly --}}
            {!! $privacyPolicies->content !!}
        @else
            <p>No Privacy Policy content available.</p>
        @endif
    </div>
@stop
