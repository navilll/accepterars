<!DOCTYPE html>
<html>
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>@yield('title')</title>

    <!-- Favicons -->
    <link rel="icon" href="{{ asset('assets/images/favicons/favicon.ico') }}" sizes="any">
    <link rel="apple-touch-icon" href="{{ asset('assets/images/favicons/apple-touch-icon.png') }}">
    <link rel="manifest" href="{{ asset('assets/images/favicons/manifest.json') }}">
	<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css" integrity="sha384-xOolHFLEh07PJGoPkLv1IbcEPTNtaed2xpHsD9ESMhqIYd0nLMwNLD69Npy4HI+N" crossorigin="anonymous">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">
    
	<style>
		.antialiased{
			padding:0px 0px;
			background: #fff;
            margin-top: -20px !important;
		}
		.main-heading{
			padding: 20px;
		}
		.bg-gray{
			background: #fff;
            padding:10px;
		}
        h2.frm_heading {
            margin: 40px 0px;
            font-weight: 700;
            line-height: 1.2;
            font-size: 40px;
        }
        .social_address
        {
                margin: 20px 0px;
        }
        .frm_btn {
            background: #343c82;
        }
        li.items_lst {
            list-style: none;
            line-height: 40px;
            font-size: 18px;
        }
        li.items_lst span .fa {
            margin: 0 10px;
            font-size: 25px;
            color: #4e5ac3;
        }
        .frm_btn:hover{
        color: #fff;
        background-color: #343c82;
        border-color: #343c82;
        }
        .form-group.col-md-6  input, input#inputAddress, textarea#exampleFormControlTextarea1{
            border-radius: 25px;
        }
	</style>
</head>
  <body class="antialiased">
        <div class="container">
            <div class=" ">
                <div class="mt-2 bg-gray">
                    <div class="p-6">
                        <div class="page">
                            <div class="translations-content-container">
                                <div class="container">
                                    <div class="tab-content translations-content-item en visible" id="en">
                                        @yield('content')
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </body>
</html>
