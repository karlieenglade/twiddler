$(() => {
  const $page = $('#all-contents'); //id in twiddler.html
  const $tweetsDiv = $('<div class="tweets"></div>'); //tweets section
  $page.append($tweetsDiv); //tweets section added to page

  //addNewTweets() needs to only add NEW tweets every time it is called
  function addNewTweets(){
  
    //streams.home is an array
    const $tweets = streams.home.map((tweet) => { 
    // ALL OF THIS IS HAPPENING IN/TO streams.home ARRAY 
    //making tweet class. object (in data-gen.js) with props: user, message
    const $tweet = $('<div class="tweet"></div>');

    
      
  

      //making username link
    let username = $('<a></a>')
    .attr('href', `#${tweet.user}`) //users[tweet.user] // + home button, refresh button should work
    .text(`@${tweet.user}`) // text of the link @username
    .on('click', function() { 
      //streams.home is filled with tweet objects that each have a user, message, and timestamp key
      // so we can filter through it and get only the current user's tweets
      let $userTweets = streams.home.filter(tweetObj => {
        return tweetObj.user === tweet.user}); //array of only the tweetObjs by that user
          // ahhhhhhhhh
    })
    

    //message needs own class "message"
    let message = $('<div></div>').addClass('message').text(tweet.message);

    //if i have tweet.created_at, convert with moment(), if not, it's rn
    let createdAt = tweet.created_at ? moment(tweet.created_at) : moment();
    //timestamp will need its own tag w/ class TIMESTAMP.    use moment.js
    let time = $('<div></div>').addClass('timestamp'); // or $('div class="timestamp"></div>');  ??
    //then making the text of time set to the createdAt time 
    time.text(createdAt
      //and using moment.js's format method to show time in correct format  
      .format('MMMM Do YYYY, h:mm:ss a'));
    //the human-friendly way "10 min ago" should have its own tag time-since-posted <--no, see below
    let timeSince = $('<div></div>')
    .addClass('humanFriendlyTimestamp') // <-- test checks for this, not "time-since-posted" like instructions say
    // using moment.js fromNow method to show time like "__ minutees ago"
    .text('(' + createdAt.fromNow() + ')');

    //append the the username, message, and timestamp to the tweet
    $tweet.append(username, ":")
    .append(message)
    .append(time, timeSince);

    // const text = `@${tweet.user}: ${tweet.message} ` + `${tweet.created_at}`; // will have to change
      
    //here, text is being made the text content/value of $tweet
    // $tweet.text(text);
    
    return $tweet;
  }); // end of map on streams.users 
  console.log($tweets.length); // 11

  $tweetsDiv.append($tweets); //$tweets is added to tweets section
  } // end of addNewTweet()

  //call function
  addNewTweets(); //so the page loads .. delete this line later?

  //button for refresh to show new tweets 
    //should be at top of list of tweets
  let button = $('<button></button') // creating the element
  .attr('id', 'new-tweets-button') // sets the id
  .text('Refresh'); // text on the button
  //then make the button functional
  button.on('click', () => {
    //refreshes the page, loads ONLY new tweets
    //so, when button is clicked, page clears then reloads with new tweets
    // $tweetsDiv.empty(); // ??
    
    addNewTweets(); //works but keeps old tweets!! adds to them 
    //after i figure this out, then PREPEND? button to body 
  })
  $('body').prepend(button); // ^^


  //allow the user to tweet. using writeTweet() in data-generator.js
  

});
