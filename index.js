$(() => {
  const $page = $('#all-contents'); //id in twiddler.html
  const $tweetsDiv = $('<div class="tweets"></div>'); //tweets section
  $page.append($tweetsDiv); //tweets section added to page

  function addNewTweets(){
    //streams.home is originally empty array
    const $tweets = streams.home.map((tweet) => { 
    // ALL OF THIS IS HAPPENING IN/TO streams.home ARRAY 
    //making tweet class 
    const $tweet = $('<div class="tweet"></div>');
    //tweet is object (in data-gen.js) with props: user, message
    //text is "@user: message"
    //making username link
    let link = $('<a></a>')
    .attr('href', `#${tweet.user}`) // <--  // streams.users[user] // link to users' tweets
    .text(`@${tweet.user}`); // text of the link

    $tweet.append(link)
    .append(`: ${tweet.message}`)
    .append(tweet.created_at);

      
    // let username = $('a').attr('href', users.user);
    // let username = $('a').attr('href', `"${streams.users[user]}"`); //tweet.user
    const text = `@${tweet.user}: ${tweet.message} ` + `${tweet.created_at}`; // will have to change
    // $('a').attr('href', tweet.user)
    // username will need its own tag NEEDS TO BE A LINK <a>
    // let username = $('a').attr('href', streams.users.user); //tweet.user
    //message will need its own tag
    let message = $('<p>').text(tweet.message);
        //timestamp will need its own tag ADD TIMESTAMP. use moment.js
          //the human-friendly way "10 min ago" should have its own tag time-since-posted
      
    //here, text is being made the text content/value of $tweet
    // $tweet.text(text);
    
    return $tweet;
  });

  $tweetsDiv.append($tweets); //$tweets is added to tweets section
  } 
  //call function
  addNewTweets(); //so the page loads
});
