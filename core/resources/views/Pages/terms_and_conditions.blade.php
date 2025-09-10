@extends('Layouts.webview')

@section('title', 'Terms And Conditions')

@section('content')
    <div class="container py-5">
        @if($termsAndConditions)
            <h2>{{ $termsAndConditions->title }}</h2>

            {{-- Render HTML content directly --}}
            {!! $termsAndConditions->content !!}
        @else
            <p>No Terms And Conditions content available.</p>
        @endif
    </div>
@stop
