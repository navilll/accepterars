@extends('Layouts.webview')

@section('title', 'About Us')

@section('content')
    <div class="container py-5">
        @if($aboutUs)
            <h2>{{ $aboutUs->title }}</h2>

            {{-- Render HTML content directly --}}
            {!! $aboutUs->content !!}
        @else
            <p>No about us content available.</p>
        @endif
    </div>
@stop
