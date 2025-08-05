$(function(){
    $('.button-more').on('mouseover',function(){
        $(this).animate({
            opacity:0.5,
            marginLeft:20,
        },100);
    });

       $('.button-more').on('mouseout',function(){
        $(this).animate({
            opacity:1.0,
            marginLeft:0,
        },100);
    });

    // カルーセル
    $('.carousel').slick({
        autoplay:true,
        dots:true,
        infinite:true,
        autoplaySpeed:3000,
        arrows:false,
    });

    // 送信ボタンクリック時の処理
    $('#submit').on('click', function(event){
        event.preventDefault();
    // 入力チェックをした結果をresultに格納
        let result =inputCheck();
    // エラー判定とメッセージを取得
    let error = result.error;
    let message = result.message;

    // エラーがなかったらフォームを送信する
    if(error == false){
        alert('お問い合わせを送信しました')
    }else{
        alert(message);
    }
    });

    // フォーカスが外れたとき(blur)にフォームの入力チェックをする
    $('#name').blur(function(){
        inputCheck();
    });

    $('#hurigana').blur(function(){
        inputCheck();
    });

    $('#email').blur(function(){
        inputCheck();
    });

    $('#tel').blur(function(){
        inputCheck();
    });

    $('#message').blur(function(){
        inputCheck();
    });


       $('#prefecture').blur(function(){
        inputCheck();
    });


    $('#agree').blur(function(){
        inputCheck();
    });
   
    // お問い合わせフォーム入力チェック
    function inputCheck(){
        let result;
        let message='';
        let error=false;
    

    // お名前のチェック
    if ($('#name').val() =='') {
        $('#name').css('background-color', '#f79999');
        error = true;
        message += 'お名前を入力してください。'; 
    }else{
        $('#name').css('background-color','#fafafa');
    }

// フリガナのチェック
    if ($('#hurigana').val() =='') {
        $('#hurigana').css('background-color', '#f79999');
        error = true;
        message += 'ふりがなを入力してください。'; 
    }else{
        $('#hurigana').css('background-color','#fafafa');
    }    

    // お問い合わせのチェック
    if ($('#message').val() =='') {
        $('#message').css('background-color', '#f79999');
        error = true;
        message += 'メッセージを入力してください。\n'; 
    }else{
        $('#message').css('background-color','#fafafa');
    }  

    // メールのチェック
    if($('#email').val() ==''||$('#email').val().indexOf('@') == -1 ||$('#email').val().indexOf('.') == -1){
            $('#email').css('background-color', '#f79999');
        error = true;
        message += 'メールアドレスが未記入、または「@」「.」が含まれていません。\n'; 
    }else{
        $('#email').css('background-color','#fafafa');
    }  

    // 電話番号チェック
    if($('#tel').val() !=''&& $('#tel').val().indexOf('-') == -1){
            $('#tel').css('background-color', '#f79999');
        error = true;
        message += '電話番号に「-」が含まれていません。\n'; 
    }else{
        $('#tel').css('background-color','#fafafa');
    }

    // 都道府県チェック
    if ($('#prefecture').val() =='') {
        $('#prefecture').css('background-color', '#f79999');
        error = true;
        message += '都道府県を選択してください。\n'; 
    }else{
        $('#prefecture').css('background-color','#fafafa');
    }  

    // 個人情報のチェックボックス
    if($('#agree').prop('checked') == false) {
        error = true;
        message += '個人情報の取り扱いについてご同意いただける場合は、チェックボックスにチェックしてください。\n';
    }
    // エラーの有無で送信ボタン切り替え
    if(error == true){
        $('#submit').attr('src','images/button-submit.png');
    }else{ $('#submit').attr('src','images/button-submit-blue.png');
    }
    // オブジェクトでエラー判定とメッセージを返す
    result = {
        error:error,
        message: message
    }
    // 戻り値としてエラーがあるかどうかを返す
    return result;
}
});