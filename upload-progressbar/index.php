<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Upload File</title>
    <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.4.1/css/bootstrap.min.css">
</head>

<body>
    <div class="container">
        <div class="row">
            <div class="col">
                <form action="upload.php" method="POST" id="form" enctype="multipart/form-data">
                    <div class="form-group">
                        <label for="fileupload">File : </label>
                        <input type="file" id="fileupload" name="file" class="form-control-file">
                        <div class="success d-none" style="padding:.3rem; color: green; font-size: 1rem; font-weight: 600;">.فایل با موفقیت بارگذاری شد</div>
                    </div>
                    <button class="btn btn-danger">submit</button>
                </form>
            </div>
        </div>
        <div class="progress mt-4 d-none">
            <div class="progress-bar" style="width: 0%;">0</div>
        </div>
    </div>
<!-- <sc--ript src="https://unpkg.com/axios@1.13.2/dist/axios.min.js"></sc--ript> -->
    <script type="module">
        import axios from './node_modules/axios/dist/esm/axios.js';
       
        const form = document.querySelector('#form');
        const progress = document.querySelector('.progress');
        const progressBar = document.querySelector('.progress-bar');
        const success = document.querySelector('.success');

        form.addEventListener('submit', function(event) {
            event.preventDefault();
            let fill = this.querySelector("#fileupload").files[0];
            if (fill) {
                let ajax = new XMLHttpRequest();
                let fillData = new FormData();

                progress.classList.remove('d-none');
                fillData.append('file', fill);

                axios.post('upload-php', fillData, {
                        onUploadProgress: progressHandler
                    })
                    .then(Response => {
                        completHandler();
                        progressBar.style.width = 0;
                    })
                    .catch(error => console.log(error));

            }

        });

        function progressHandler(event) {
            let person = Math.round((event.loaded / event.total) * 100);
            progressBar.style.width = `${person}%`;
            progressBar.innerHTML = `${person}%`;
        }

        function completHandler() {
            progress.classList.add('d-none');
            success.classList.remove('d-none');
        }
    </script>
</body>

</html>